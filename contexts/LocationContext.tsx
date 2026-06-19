'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface LocationState {
  label: string;
  pincode: string;
}

interface LocationContextValue {
  location: LocationState;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  setLocationByPincode: (pincode: string, label?: string) => void;
}

const DEFAULT_LOCATION: LocationState = { label: 'Madurai 625018', pincode: '625018' };

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<LocationState>(DEFAULT_LOCATION);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('deliveryLocation');
    if (saved) {
      try {
        setLocation(JSON.parse(saved));
      } catch {
        // ignore malformed value
      }
    }
  }, []);

  const setLocationByPincode = (pincode: string, label?: string) => {
    const next = { pincode, label: label || pincode };
    setLocation(next);
    localStorage.setItem('deliveryLocation', JSON.stringify(next));
    setIsModalOpen(false);
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        isModalOpen,
        openModal: () => setIsModalOpen(true),
        closeModal: () => setIsModalOpen(false),
        setLocationByPincode,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within a LocationProvider');
  return ctx;
}
