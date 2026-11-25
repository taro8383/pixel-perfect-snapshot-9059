import { createServerFn } from '@tanstack/react-start';
import { bookingSchema, checklistSchema, defaultSlots } from './arrival';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';

const WEBHOOK_URL = import.meta.env['VITE_LEAD_WEBHOOK_URL'] ?? '';

async function notifyWebhook(lead: Record<string, unknown>) {
  if (!WEBHOOK_URL) return;
  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, received_at: new Date().toISOString() }),
    });
  } catch (error) {
    console.warn('Lead webhook delivery failed:', error);
  }
}

export const getAvailability = createServerFn({ method: 'GET' }).handler(async () => {
  const offered = new Map<string, { call_date: string; call_time: string }>();
  for (const slot of defaultSlots()) offered.set(`${slot.call_date} ${slot.call_time}`, slot);
  try {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const today = new Date().toISOString().slice(0, 10);
    const [slotsResult, bookingsResult] = await Promise.all([
      supabaseAdmin.from('call_slots').select('call_date,call_time').gte('call_date', today).order('call_date').order('call_time').limit(1000),
      supabaseAdmin.from('arrival_bookings').select('call_date,call_time').gte('call_date', today).limit(1000),
    ]);
    if (!slotsResult.error) {
      for (const slot of slotsResult.data ?? []) offered.set(`${slot.call_date} ${slot.call_time}`, { call_date: slot.call_date, call_time: slot.call_time });
    }
    if (!bookingsResult.error) {
      for (const row of bookingsResult.data ?? []) offered.delete(`${row.call_date} ${row.call_time}`);
    }
  } catch (error) {
    console.warn('[Availability] Using default call times:', error);
  }
  return [...offered.values()].sort((a, b) => a.call_date.localeCompare(b.call_date) || a.call_time.localeCompare(b.call_time));
});

const leadInput = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('booking'), data: bookingSchema }),
  z.object({ kind: z.literal('checklist'), data: checklistSchema }),
]);

export const submitLead = createServerFn({ method: 'POST' })
  .validator((input: unknown) => leadInput.parse(input))
  .handler(async ({ data }) => {
    const configured = Boolean(process.env['SUPABASE_URL'] && process.env['SUPABASE_SERVICE_ROLE_KEY']);
    if (!configured) {
      await notifyWebhook({ kind: data.kind, ...data.data, local_preview: true });
      return { id: `local-${Date.now()}`, local: true };
    }
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    if (data.kind === 'booking') {
      const { data: id, error } = await supabaseAdmin.rpc('reserve_arrival_booking', { payload: data.data });
      if (error) throw new Error('This time is no longer available. Please choose another time.');
      if (!id) throw new Error('Your booking could not be saved. Please try again.');
      await notifyWebhook({ kind: 'booking', id, ...data.data });
      return { id };
    }
    const { data: row, error } = await supabaseAdmin.from('checklist_requests').insert(data.data).select('id').single();
    if (error || !row) throw new Error('Your request could not be saved. Please try again.');
    await notifyWebhook({ kind: 'checklist', id: row.id, ...data.data });
    return { id: row.id };
  });

export const getAdminData = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: allowed } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (!allowed) throw new Error('Owner access has not been granted to this account.');
  const [slots, bookings, checklists] = await Promise.all([
    context.supabase.from('call_slots').select('*').order('call_date').order('call_time'),
    context.supabase.from('arrival_bookings').select('*').order('created_at', { ascending: false }).limit(100),
    context.supabase.from('checklist_requests').select('*').order('created_at', { ascending: false }).limit(100),
  ]);
  if (slots.error || bookings.error || checklists.error) throw new Error('Could not load your calendar.');
  return { slots: slots.data ?? [], bookings: bookings.data ?? [], checklists: checklists.data ?? [], email: context.claims.email ?? '' };
});

export const editSlot = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
  .validator((input: unknown) => z.object({ call_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), call_time: z.string().regex(/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$/), action: z.enum(['add','remove']) }).parse(input))
  .handler(async ({ context, data }) => {
    const { data: allowed } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
    if (!allowed) throw new Error('Owner access required.');
    if (data.call_date < new Date().toISOString().slice(0,10)) throw new Error('Choose a future date.');
    if (data.action === 'add') {
      const { data: booking } = await context.supabase.from('arrival_bookings').select('id').eq('call_date', data.call_date).eq('call_time', data.call_time).maybeSingle();
      if (booking) throw new Error('This time is already booked.');
      const { error } = await context.supabase.from('call_slots').upsert({ call_date: data.call_date, call_time: data.call_time }, { onConflict: 'call_date,call_time' });
      if (error) throw new Error('Could not add this time.');
    } else {
      const { error } = await context.supabase.from('call_slots').delete().eq('call_date', data.call_date).eq('call_time', data.call_time);
      if (error) throw new Error('Could not remove this time.');
    }
    return { success: true };
  });