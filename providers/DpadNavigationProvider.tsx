"use client";

/**
 * DpadNavigationProvider
 * ─────────────────────
 * Context global yang mengkoordinasikan navigasi D-pad remote TV antar zona:
 *   • "header"      — fokus ada di header (tombol language toggle / dropdown)
 *   • "bottom-menu" — fokus ada di bottom navigation menu
 *   • "content"     — fokus ada di konten halaman
 *
 * Komponen Header & BottomMenu harus membaca zone ini sebelum memproses
 * event keyboard agar tidak saling "rebut" input dari remote.
 */

import { createContext, useContext, useState, useCallback } from "react";

export type DpadZone = "header" | "bottom-menu" | "content";

interface DpadNavigationContextType {
    activeZone: DpadZone;
    setZone: (zone: DpadZone) => void;
    isZone: (zone: DpadZone) => boolean;
}

const DpadNavigationContext = createContext<DpadNavigationContextType | null>(null);

export function DpadNavigationProvider({ children }: { children: React.ReactNode }) {
    // Default: fokus mulai dari bottom-menu supaya user bisa langsung navigasi menu
    const [activeZone, setActiveZone] = useState<DpadZone>("bottom-menu");

    const setZone = useCallback((zone: DpadZone) => {
        setActiveZone(zone);
    }, []);

    const isZone = useCallback(
        (zone: DpadZone) => activeZone === zone,
        [activeZone]
    );

    return (
        <DpadNavigationContext.Provider value={{ activeZone, setZone, isZone }}>
            {children}
        </DpadNavigationContext.Provider>
    );
}

export function useDpadNavigation() {
    const ctx = useContext(DpadNavigationContext);
    if (!ctx) {
        throw new Error("useDpadNavigation harus dipakai di dalam DpadNavigationProvider");
    }
    return ctx;
}
