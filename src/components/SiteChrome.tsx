import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { BookingDrawer, ChecklistModal } from './booking-drawer';
import { HUBS, PACKAGES } from '@/lib/arrival';

type Hub = typeof HUBS[number];
type Pkg = typeof PACKAGES[number];

type SiteChromeValue = {
  openBooking: (hub?: Hub, pkg?: Pkg) => void;
  openChecklist: () => void;
};

const SiteChromeContext = createContext<SiteChromeValue | null>(null);

export function useSiteChrome() {
  const value = useContext(SiteChromeContext);
  if (!value) throw new Error('useSiteChrome must be used inside SiteChromeProvider');
  return value;
}

export function SiteChromeProvider({ children }: { children: ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingHub, setBookingHub] = useState<Hub | undefined>(undefined);
  const [bookingPkg, setBookingPkg] = useState<Pkg>('beta');
  const [checklistOpen, setChecklistOpen] = useState(false);

  const openBooking = useCallback((hub?: Hub, pkg?: Pkg) => {
    setBookingHub(hub);
    setBookingPkg(pkg ?? 'beta');
    setBookingOpen(true);
  }, []);

  const openChecklist = useCallback(() => setChecklistOpen(true), []);

  const value = useMemo(() => ({ openBooking, openChecklist }), [openBooking, openChecklist]);

  return (
    <SiteChromeContext.Provider value={value}>
      {children}
      <BookingDrawer
        key={bookingPkg}
        pkg={bookingPkg}
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        {...(bookingHub ? { initialHub: bookingHub } : {})}
      />
      <ChecklistModal open={checklistOpen} onOpenChange={setChecklistOpen} />
    </SiteChromeContext.Provider>
  );
}
