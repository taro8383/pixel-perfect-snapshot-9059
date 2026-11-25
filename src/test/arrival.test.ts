import { describe, it, expect } from 'vitest';
import { OFFER, qualifies, nextDays, defaultSlots, bookingSchema, checklistSchema, TIMES, PACKAGES } from '@/lib/arrival';
describe('Arrival offer rules', () => {
  it('prices founding beta at €599 and regular at €1,490', () => { expect(OFFER.beta).toBe(599); expect(OFFER.regular).toBe(1490); });
  it('splits beta into €199 deposit plus €400 after viewings', () => { expect(OFFER.deposit).toBe(199); expect(OFFER.balance).toBe(400); expect(OFFER.deposit + OFFER.balance).toBe(OFFER.beta); });
  it('prices Executive & Family at €1,290, normally €3,490', () => { expect(OFFER.executive).toBe(1290); expect(OFFER.executiveRegular).toBe(3490); });
  it('prices the Self-Relocation Vault at €49', () => { expect(OFFER.vault).toBe(49); });
  it('limits founding beta to five clients', () => { expect(OFFER.betaClients).toBe(5); });
  it('caps arrival coordination at two per week', () => { expect(OFFER.arrivalsPerWeek).toBe(2); });
  it('routes budgets under €500 away from paid concierge', () => { expect(qualifies('Under €500/mo')).toBe(false); expect(qualifies('€500–€900/mo')).toBe(true); expect(qualifies('€900–€1,500/mo')).toBe(true); expect(qualifies('€1,500+/mo')).toBe(true); });
  it('guarantees five viewings within 72 hours', () => { expect(OFFER.viewingMinimum).toBe(5); expect(OFFER.viewingHours).toBe(72); });
  it('covers up to €300 extra accommodation', () => { expect(OFFER.accommodationCover).toBe(300); });
  it('offers the next seven days in Podgorica time', () => { const days = nextDays(new Date('2026-11-23T23:30:00Z')); expect(days).toHaveLength(7); expect(days[0]?.value).toBe('2026-11-25'); expect(days[6]?.value).toBe('2026-12-01'); });
  it('rejects under-budget bookings at the server boundary', () => { expect(bookingSchema.safeParse({ name: 'Test Arrival', email: 'test@example.com', whatsapp: '+38268741151', hub: 'Podgorica', arrival_date: nextDays()[0]?.value, budget: 'Under €500/mo', priority: 'Full arrival setup', call_date: nextDays()[0]?.value, call_time: '10:00' }).success).toBe(false); });
  it('accepts only the five published call times', () => {
    const base = { name: 'Test Arrival', email: 'test@example.com', whatsapp: '+38268741151', hub: 'Podgorica', arrival_date: nextDays()[0]?.value, budget: '€500–€900/mo', priority: 'Full arrival setup', call_date: nextDays()[0]?.value };
    for (const call_time of TIMES) expect(bookingSchema.safeParse({ ...base, call_time }).success).toBe(true);
    expect(bookingSchema.safeParse({ ...base, call_time: '10:15' }).success).toBe(false);
  });
  it('offers the five call times on Monday-Saturday over the next seven days', () => {
    const slots = defaultSlots(new Date('2026-11-23T23:30:00Z'));
    expect(slots).toHaveLength(30);
    expect(slots[0]).toEqual({ call_date: '2026-11-25', call_time: '10:00' });
    expect(slots.every(slot => new Date(`${slot.call_date}T12:00:00Z`).getUTCDay() !== 0)).toBe(true);
  });
  it('uses beta and executive tier codes in booking payloads', () => { expect(PACKAGES).toEqual(['beta', 'executive']); });
  it('accepts vault early-access waitlist leads', () => { expect(checklistSchema.safeParse({ email: 'test@example.com', source: 'vault' }).success).toBe(true); });
});