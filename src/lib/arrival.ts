import { z } from 'zod';

export const OFFER = { beta: 599, regular: 1490, deposit: 199, balance: 400, executive: 1290, executiveRegular: 3490, vault: 49, spotsLeft: 3, betaClients: 5, arrivalsPerWeek: 2, minimumBudget: 500, viewingMinimum: 5, viewingHours: 72, accommodationCover: 300 };
export const HUBS = ['Tivat & Kotor Bay', 'Budva Riviera', 'Podgorica', 'Bar & Coast'] as const;
export const BUDGETS = ['Under €500/mo', '€500–€900/mo', '€900–€1,500/mo', '€1,500+/mo'] as const;
export const PRIORITIES = ['Finding a 12-month lease', 'Bank & residency sequence', 'Full arrival setup'] as const;
export const PACKAGES = ['Founding Beta', 'Executive & Family'] as const;
export const TIMES = ['10:00', '11:30', '14:00', '16:00', '18:00'] as const;
export const qualifies = (budget: string) => BUDGETS.slice(1).some(value => value === budget);
export function todayPodgorica(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Podgorica', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
export function nextDays(now = new Date()) {
  const start = todayPodgorica(now);
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(`${start}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + i + 1);
    return { value: date.toISOString().slice(0, 10), day: new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'Europe/Podgorica' }).format(date), date: date.getUTCDate(), month: new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'Europe/Podgorica' }).format(date) };
  });
}
const futureDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => !Number.isNaN(Date.parse(value)) && value >= todayPodgorica(), 'Choose today or a future date.');
export const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100), email: z.email().max(254), whatsapp: z.string().trim().regex(/^\+?[\d\s()-]{7,25}$/, 'Enter a valid WhatsApp number.'),
  hub: z.enum(HUBS), arrival_date: futureDate, budget: z.enum(BUDGETS).refine(qualifies, 'The concierge is for rental budgets of €500/month or above.'), priority: z.enum(PRIORITIES), package: z.enum(PACKAGES).default('Founding Beta'),
  call_date: futureDate.refine(value => nextDays().some(day => day.value === value), 'Choose a date in the next seven days.'), call_time: z.string().regex(/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$/),
});
export const checklistSchema = z.object({ email: z.email().max(254), whatsapp: z.string().trim().max(25).default(''), source: z.enum(['checklist', 'budget']).default('checklist') });