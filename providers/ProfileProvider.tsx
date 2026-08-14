"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";
import { Lang, DeviceProfile } from "@/types/object";

interface ProfileContextType {
  profile: DeviceProfile | null;
  langs: Lang[];
  activeLangId: number | null;
  setActiveLangId: (id: number) => void;
  getContent: (field: string) => string | null;
}

export const ProfileContext = createContext<ProfileContextType | null>(null);

// Kunci localStorage buat inget bahasa terakhir dipilih (persist across reboot TV)
const ACTIVE_LANG_STORAGE_KEY = "active_lang_id";

export function ProfileProvider({
  children,
  profile,
}: {
  children: React.ReactNode;
  profile: DeviceProfile | null;
}) {
  const langs: Lang[] = profile?.property?.langs ?? [];

  const defaultLang = useMemo(
    () => langs.find((l) => l.default === 1) ?? langs[0] ?? null,
    [langs]
  );

  const [activeLangId, setActiveLangIdState] = useState<number | null>(() => {
    // Guard SSR: localStorage cuma ada di client
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem(ACTIVE_LANG_STORAGE_KEY);
      if (saved && langs.some((l) => l.id === Number(saved))) {
        return Number(saved);
      }
    }
    return defaultLang?.id ?? null;
  });

  const setActiveLangId = useCallback((id: number) => {
    setActiveLangIdState(id);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(ACTIVE_LANG_STORAGE_KEY, String(id));
    }
  }, []);

  // Index object_contents jadi Map sekali tiap profile berubah,
  // biar getContent() jadi O(1) bukan filter ulang tiap panggil.
  const contentIndex = useMemo(() => {
    const byFieldLang = new Map<string, string>();
    const byFieldFallback = new Map<string, string>();

    const contents = profile?.object_contents ?? [];
    for (const c of contents) {
      const key = `${c.object_field}:${c.lang_id}`;
      byFieldLang.set(key, c.object_value);

      // simpan entry pertama yang ketemu per field, buat fallback
      if (!byFieldFallback.has(c.object_field)) {
        byFieldFallback.set(c.object_field, c.object_value);
      }
    }

    return { byFieldLang, byFieldFallback };
  }, [profile]);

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

  // Memoize value-nya biar consumer nggak re-render kalau isinya sama
  const value = useMemo<ProfileContextType>(
    () => ({ profile, langs, activeLangId, setActiveLangId, getContent }),
    [profile, langs, activeLangId, setActiveLangId, getContent]
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile() harus dipakai di dalam <ProfileProvider>");
  }
  return ctx;
}