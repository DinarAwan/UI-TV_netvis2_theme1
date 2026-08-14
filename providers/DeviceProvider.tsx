"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";
import { Lang, Device } from "@/types/object";

interface DeviceContextType {
  device: Device | null;
  langs: Lang[];
  activeLangId: number | null;
  setActiveLangId: (id: number) => void;
  getContent: (field: string) => string | null;
}

// di-export biar bisa dibaca langsung (useContext) oleh hook gabungan
// tanpa lewat useDevice(), lihat lib/useContentSource.ts
export const DeviceContext = createContext<DeviceContextType | null>(null);

export function DeviceProvider({
  children,
  device,
}: {
  children: React.ReactNode;
  device: Device | null;
}) {
  const langs: Lang[] = device?.property?.langs ?? [];

  const defaultLang = useMemo(
    () => langs.find((l) => l.default === 1) ?? langs[0] ?? null,
    [langs]
  );

  const [activeLangId, setActiveLangId] = useState<number | null>(
    defaultLang?.id ?? null
  );

  // Index object_contents sekali tiap `device` berubah, biar getContent()
  // O(1) — bukan .filter() ulang tiap dipanggil (Home manggil ini berkali-kali per render)
  const contentIndex = useMemo(() => {
    const byFieldLang = new Map<string, string>();
    const byFieldFallback = new Map<string, string>();

    const contents = device?.profile?.object_contents ?? [];
    for (const c of contents) {
      const key = `${c.object_field}:${c.lang_id}`;
      byFieldLang.set(key, c.object_value);

      if (!byFieldFallback.has(c.object_field)) {
        byFieldFallback.set(c.object_field, c.object_value);
      }
    }

    return { byFieldLang, byFieldFallback };
  }, [device]);

  const getContent = useCallback(
    (field: string): string | null => {
      const preferred = contentIndex.byFieldLang.get(
        `${field}:${activeLangId}`
      );
      if (preferred !== undefined) return preferred;

      const fallback = contentIndex.byFieldFallback.get(field);
      return fallback ?? null;
    },
    [contentIndex, activeLangId]
  );

  const value = useMemo<DeviceContextType>(
    () => ({ device: device ?? null, langs, activeLangId, setActiveLangId, getContent }),
    [device, langs, activeLangId, getContent]
  );

  return (
    <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}