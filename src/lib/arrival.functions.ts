import { createServerFn } from '@tanstack/react-start';
import { bookingSchema, checklistSchema } from './arrival';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';

export const getAvailability = createServerFn({ method: 'GET' }).handler(async () => {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data, error } = await supabaseAdmin.from('call_slots').select('call_date,call_time').gte('call_date', new Date().toISOString().slice(0,10)).order('call_date').order('call_time').limit(1000);
  if (error) throw new Error('Call times could not be loaded. Please try again.');
  return data ?? [];
});

export const submitBooking = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: id, error } = await supabaseAdmin.rpc('reserve_arrival_booking', { payload: data });
    if (error) throw new Error('This time is no longer available. Please choose another time.');
    if (!id) throw new Error('Your booking could not be saved. Please try again.');
    return { id };
  });

export const submitChecklist = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => checklistSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: row, error } = await supabaseAdmin.from('checklist_requests').insert(data).select('id').single();
    if (error || !row) throw new Error('Your request could not be saved. Please try again.');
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
  .inputValidator((input: unknown) => z.object({ call_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), call_time: z.string().regex(/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$/), action: z.enum(['add','remove']) }).parse(input))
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