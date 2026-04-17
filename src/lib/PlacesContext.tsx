"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SavedPlace {
  id: string;
  label: string;
  address: string;
  type: "home" | "work" | "other";
}

interface PlacesContextType {
  places: SavedPlace[];
  addPlace: (place: Omit<SavedPlace, "id">) => void;
  removePlace: (id: string) => void;
  getDefaultPlaces: () => { home?: SavedPlace; work?: SavedPlace };
}

const PlacesContext = createContext<PlacesContextType | undefined>(undefined);

export function PlacesProvider({ children }: { children: ReactNode }) {
  const [places, setPlaces] = useState<SavedPlace[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("rideshare_places");
    if (saved) {
      try {
        setPlaces(JSON.parse(saved));
      } catch {}
    } else {
      setPlaces([
        { id: "p1", label: "Home", address: "123 Market St, San Francisco, CA", type: "home" },
        { id: "p2", label: "Work", address: "456 Tech Blvd, Palo Alto, CA", type: "work" },
      ]);
    }
  }, []);

  const save = (newPlaces: SavedPlace[]) => {
    setPlaces(newPlaces);
    localStorage.setItem("rideshare_places", JSON.stringify(newPlaces));
  };

  const addPlace = (place: Omit<SavedPlace, "id">) => {
    const newPlace: SavedPlace = { ...place, id: `p_${Date.now()}` };
    save([...places, newPlace]);
  };

  const removePlace = (id: string) => {
    save(places.filter((p) => p.id !== id));
  };

  const getDefaultPlaces = () => {
    const home = places.find((p) => p.type === "home");
    const work = places.find((p) => p.type === "work");
    return { home, work };
  };

  return (
    <PlacesContext.Provider value={{ places, addPlace, removePlace, getDefaultPlaces }}>
      {children}
    </PlacesContext.Provider>
  );
}

export function usePlaces() {
  const context = useContext(PlacesContext);
  if (!context) throw new Error("usePlaces must be used within PlacesProvider");
  return context;
}