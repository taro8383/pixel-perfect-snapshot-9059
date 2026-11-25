import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { LogOut, MessageCircle, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { editSlot, getAdminData } from '@/lib/arrival.functions';
import { nextDays, todayPodgorica } from '@/lib/arrival';
import { Wordmark } from '../index';

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => ({ meta: [{ title: 'Owner calendar | Montenegro Landing Pad' }, { name: 'description', content: 'Manage clarity call availability and arrival bookings.' }, { property: 'og:title', content: 'Owner calendar | Montenegro Landing Pad' }, { property: 'og:description', content: 'Private availability and bookings.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: Admin,
});
const QUICK = ['09:00','10:00','11:30','13:00','14:00','15:30','16:00','17:00','18:00','19:00'];
function Admin() {
  const load = useServerFn(getAdminData); const edit = useServerFn(editSlot); const qc = useQueryClient(); const navigate = useNavigate();
  const q = useQuery({ queryKey: ['owner-calendar'], queryFn: () => load(), retry: false });
  const [date, setDate] = useState(nextDays()[0]?.value ?? todayPodgorica()); const [custom, setCustom] = useState('12:00'); const [err, setErr] = useState(''); const [tab, setTab] = useState<'calendar'|'bookings'|'checklists'>('calendar');
  const change = async (call_time: string, action: 'add'|'remove') => { setErr(''); try { await edit({ data: { call_date: date, call_time, action } }); await qc.invalidateQueries({ queryKey: ['owner-calendar'] }); } catch (e) { setErr(e instanceof Error ? e.message : 'Could not update.'); } };
  const signOut = async () => { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); navigate({ to: '/auth', search: { redirect: undefined }, replace: true }); };
  if (q.isLoading) return <main className="page-width admin-page"><p className="drawer-description mt-20">Opening your calendar…</p></main>;
  if (q.error) return <main className="auth-page"><Wordmark/><h1 className="drawer-title mt-12">Owner access needed.</h1><p className="drawer-description">This account can’t manage the calendar. Sign in with your verified owner email.</p><Button variant="editorial" onClick={signOut}>Use another account</Button></main>;
  const d = q.data!; const open = d.slots.filter(s => s.call_date === date).map(s => s.call_time); const booked = d.bookings.filter(b => b.call_date === date).map(b => b.call_time);
  const times = Array.from(new Set([...QUICK, ...open, ...booked])).sort();
  return <main className="page-width admin-page"><header className="admin-header"><Wordmark/><div className="flex items-center gap-4"><span className="text-xs text-muted-foreground">{d.email}</span><Button variant="ghost" onClick={signOut}><LogOut/>Sign out</Button></div></header>
  <h1 className="admin-title">Your calendar.</h1><p className="drawer-description">Set 15-minute call times for each day. Visitors only see times you open. All times in Podgorica.</p>
  <div className="admin-tabs">{(['calendar','bookings','checklists'] as const).map(t => <Button key={t} variant={tab===t?'selected':'choice'} onClick={() => setTab(t)}>{t === 'calendar' ? 'Availability' : t === 'bookings' ? `Bookings (${d.bookings.length})` : `Checklist requests (${d.checklists.length})`}</Button>)}</div>
  {tab === 'calendar' && <section className="admin-calendar"><div><label className="field-label" htmlFor="admin-date">Day</label><input id="admin-date" type="date" className="field-input" min={todayPodgorica()} value={date} onChange={e => setDate(e.target.value)}/><p className="legal">Visitors can book within the next 7 days. You can prepare further ahead.</p><label className="field-label" htmlFor="custom-time">Add another time</label><div className="flex gap-2"><input id="custom-time" type="time" step={900} className="field-input" value={custom} onChange={e => setCustom(e.target.value)}/><Button variant="editorial" className="h-[45px]" onClick={() => change(custom, 'add')}><Plus/>Add</Button></div></div>
  <div><span className="stat-label">{new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</span><div className="admin-times">{times.map(t => { const isBooked = booked.includes(t); const isOpen = open.includes(t); return <Button key={t} disabled={isBooked} variant={isOpen ? 'selected' : 'choice'} className={`admin-time ${isBooked ? 'booked' : ''}`} onClick={() => change(t, isOpen ? 'remove' : 'add')} aria-pressed={isOpen}>{t}{isBooked && ' · booked'}</Button>; })}</div><p className="legal">Tap a time to open or close it. Highlighted times are open to visitors.</p>{err && <p className="form-error" role="alert">{err}</p>}</div></section>}
  {tab === 'bookings' && <div className="admin-table-wrap mb-12"><table className="admin-list"><thead><tr><th>Call</th><th>Client</th><th>Arrival</th><th>Package, budget & priority</th><th/></tr></thead><tbody>{d.bookings.map(b => <tr key={b.id}><td>{b.call_date}<br/>{b.call_time}</td><td>{b.name}<br/>{b.email}<br/>{b.whatsapp}</td><td>{b.hub}<br/>{b.arrival_date}</td><td>{b.package}<br/>{b.budget}<br/>{b.priority}</td><td><Button variant="link" asChild><a href={`https://wa.me/${b.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer"><MessageCircle/>WhatsApp</a></Button></td></tr>)}{!d.bookings.length && <tr><td colSpan={5}>No bookings yet.</td></tr>}</tbody></table></div>}
  {tab === 'checklists' && <div className="admin-table-wrap mb-12"><table className="admin-list"><thead><tr><th>Date</th><th>Email</th><th>WhatsApp</th><th>Source</th></tr></thead><tbody>{d.checklists.map(c => <tr key={c.id}><td>{new Date(c.created_at).toLocaleDateString('en-GB')}</td><td>{c.email}</td><td>{c.whatsapp || '—'}</td><td>{c.source === 'budget' ? 'Under €500 budget' : c.source === 'vault' ? 'Vault early-access waitlist' : 'Checklist download'}</td></tr>)}{!d.checklists.length && <tr><td colSpan={4}>No requests yet.</td></tr>}</tbody></table></div>}
  </main>;
}
