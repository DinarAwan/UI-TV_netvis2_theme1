"use client";

/**
 * DpadNavigationProvider
 * ─────────────────────
 * Context global yang mengkoordinasikan navigasi D-pad remote TV antar zona:
 *   • "header"      — fokus ada di header (tombol language toggle / dropdown)
 *   • "bottom-menu" — fokus ada di bottom navigation menu
 *   • "content"     — fokus ada di konten halaman
 *   • "modal"       — fokus terkunci di dalam popup/modal (GmGreeting, AdsButton, dll)
 *
 * Komponen Header & BottomMenu harus membaca zone ini sebelum memproses
 * event keyboard agar tidak saling "rebut" input dari remote.
 *
 * PENTING soal focus asli (DOM focus):
 * Remote TV (via WebView Android) pada dasarnya memindahkan DOM focus mirip
 * seperti tombol Tab di keyboard laptop, dan tombol OK sering kali di-treat
 * sebagai "klik" pada elemen yang SEDANG focus — bukan sekadar event keydown
 * global. Karena itu, setiap komponen yang ikut zone ini WAJIB benar-benar
 * memanggil `elemenRef.current?.focus()` ketika zone-nya aktif, bukan hanya
 * mengandalkan listener `window.addEventListener("keydown", ...)`.
 * Konvensi: elemen yang dinavigasi via zone ini pakai `tabIndex={-1}` (supaya
 * tidak ikut urutan Tab natural browser, tapi tetap bisa di-focus via JS).
 */

import { createContext, useContext, useState, useCallback, useRef } from "react";

export type DpadZone = "header" | "bottom-menu" | "content" | "modal";

interface DpadNavigationContextType {
    activeZone: DpadZone;
    // Zone sebelum activeZone yang sekarang. Berguna untuk halaman yang
    // TIDAK punya elemen internal untuk di-fokus (mis. slider < 3 item):
    // begitu masuk "content", halaman itu perlu tahu datang dari arah mana
    // (bottom-menu atau header) supaya bisa langsung meneruskan fokus ke
    // arah yang BERLAWANAN — bukan balik lagi ke asalnya (yang bikin fokus
    // "macet" bolak-balik di tempat yang sama).
    previousZone: DpadZone;
    setZone: (zone: DpadZone) => void;
    isZone: (zone: DpadZone) => boolean;
}

const DpadNavigationContext = createContext<DpadNavigationContextType | null>(null);

export function DpadNavigationProvider({ children }: { children: React.ReactNode }) {
    // Default: fokus mulai dari bottom-menu supaya user bisa langsung navigasi menu
    const [activeZone, setActiveZone] = useState<DpadZone>("bottom-menu");
    const [previousZone, setPreviousZone] = useState<DpadZone>("bottom-menu");
    // Ref supaya setZone selalu tahu zone TERKINI saat dipanggil, tanpa
    // bergantung pada closure/dependency (setZone sengaja punya identity
    // stabil lewat useCallback([]) ).
    const zoneRef = useRef<DpadZone>("bottom-menu");

    const setZone = useCallback((zone: DpadZone) => {
        setPreviousZone(zoneRef.current);
        zoneRef.current = zone;
        setActiveZone(zone);
    }, []);

    const isZone = useCallback(
        (zone: DpadZone) => activeZone === zone,
        [activeZone]
    );

    return (
        <DpadNavigationContext.Provider value={{ activeZone, previousZone, setZone, isZone }}>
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
