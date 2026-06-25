"use client";

import { createContext, useContext, useState } from "react";

interface Lang {
  id: number;
  lang: string;
  lang_short: string;
  default: number;
}

interface DeviceContextType {
  device: any;
  activeLangId: number | null;
  setActiveLangId: (id: number) => void;
  getContent: (field: string) => string | null;
}

const DeviceContext = createContext<DeviceContextType | null>(null);

export function DeviceProvider({
  children,
  device,
}: {
  children: React.ReactNode;
  device: any;
}) {
  const langs: Lang[] = device?.property?.langs ?? [];

  // Ambil default lang dari property, fallback ke lang pertama yang ada
  const defaultLang = langs.find((l) => l.default === 1) ?? langs[0];

  const [activeLangId, setActiveLangId] = useState<number | null>(
    defaultLang?.id ?? null
  );

  // Helper getContent — otomatis pakai activeLangId
  // Fallback: kalau lang aktif tidak punya konten, ambil dari lang lain yang tersedia
  const getContent = (field: string): string | null => {
    const contents = device?.profile?.object_contents ?? [];
    const matches = contents.filter((c: any) => c.object_field === field);

    if (matches.length === 0) return null;

    // Cari berdasarkan lang aktif
    const preferred = matches.find((c: any) => c.lang_id === activeLangId);
    if (preferred) return preferred.object_value;

    // Fallback ke entry pertama yang tersedia
    return matches[0]?.object_value ?? null;
  };

  return (
    <DeviceContext.Provider
      value={{ device, activeLangId, setActiveLangId, getContent }}
    >
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}