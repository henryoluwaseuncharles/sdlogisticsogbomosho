import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { doc, getDocFromServer, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { seedDeliveryRates, type DeliveryRate } from "@/data/deliveryRates";

interface DeliveryRatesContextType {
  rates: DeliveryRate[];
  saveRates: (rates: DeliveryRate[]) => void;
  resetRates: () => void;
}

const DeliveryRatesContext = createContext<DeliveryRatesContextType | undefined>(undefined);
const RATES_DOC_PATH = ["appData", "deliveryRates"] as const;
const LOCAL_STORAGE_KEY = "sd_interstate_delivery_rates";

const readLocalRates = (): DeliveryRate[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return seedDeliveryRates;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? (parsed as DeliveryRate[]) : seedDeliveryRates;
  } catch {
    return seedDeliveryRates;
  }
};

const normalizeRate = (rate: DeliveryRate) => ({
  id: rate.id,
  destination: rate.destination,
  price: rate.price,
  ...(rate.note ? { note: rate.note } : {}),
});

export const DeliveryRatesProvider = ({ children }: { children: ReactNode }) => {
  const [rates, setRates] = useState<DeliveryRate[]>(seedDeliveryRates);
  const ratesDocRef = useMemo(
    () => (isFirebaseConfigured ? doc(db, ...RATES_DOC_PATH) : null),
    []
  );

  useEffect(() => {
    if (!ratesDocRef) {
      setRates(readLocalRates());
      return;
    }

    const unsubscribe = onSnapshot(
      ratesDocRef,
      (snapshot) => {
        if (!snapshot.exists()) return;
        const data = snapshot.data();
        const raw = Array.isArray(data?.rates) ? (data.rates as DeliveryRate[]) : [];
        if (raw.length) setRates(raw);
      },
      () => {
        // Keep seed rates when Firestore cannot be reached.
      }
    );

    return () => unsubscribe();
  }, [ratesDocRef]);

  // Keep installed and backgrounded devices in sync with the latest price edits.
  useEffect(() => {
    if (!ratesDocRef) return;

    let cancelled = false;

    const refreshFromServer = async () => {
      try {
        const snapshot = await getDocFromServer(ratesDocRef);
        if (cancelled || !snapshot.exists()) return;
        const data = snapshot.data();
        const raw = Array.isArray(data?.rates) ? (data.rates as DeliveryRate[]) : [];
        if (raw.length) setRates(raw);
      } catch {
        // Keep the current price list when the device is offline.
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") void refreshFromServer();
    };

    window.addEventListener("focus", refreshFromServer);
    window.addEventListener("online", refreshFromServer);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    const interval = window.setInterval(() => void refreshFromServer(), 5 * 60 * 1000);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", refreshFromServer);
      window.removeEventListener("online", refreshFromServer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearInterval(interval);
    };
  }, [ratesDocRef]);

  const saveRates = (next: DeliveryRate[]) => {
    const cleaned = next.map(normalizeRate);
    setRates(cleaned);
    if (!ratesDocRef) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cleaned));
      } catch {
        // Ignore storage errors to keep the admin usable offline.
      }
      return;
    }
    void setDoc(
      ratesDocRef,
      { rates: cleaned, updatedAt: serverTimestamp() },
      { merge: true }
    ).catch(() => {
      // Ignore Firestore write errors here; admin UI reports success optimistically.
    });
  };

  const resetRates = () => saveRates(seedDeliveryRates);

  const value = useMemo(
    () => ({ rates, saveRates, resetRates }),
    [rates]
  );

  return <DeliveryRatesContext.Provider value={value}>{children}</DeliveryRatesContext.Provider>;
};

export const useDeliveryRates = () => {
  const ctx = useContext(DeliveryRatesContext);
  if (!ctx) throw new Error("useDeliveryRates must be used within DeliveryRatesProvider");
  return ctx;
};
