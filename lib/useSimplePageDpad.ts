"use client";

/**
 * useSimplePageDpad
 * ─────────────────
 * Hook ini dipakai oleh halaman-halaman yang TIDAK punya navigasi internal
 * (tidak ada tab menu, tidak ada slider yang bisa di-navigate).
 *
 * Perilaku:
 *   - Ketika global zone === "content":
 *       ArrowUp   → pindah ke "header"
 *       ArrowDown → pindah ke "bottom-menu"
 *
 * Ini memastikan user yang menekan ArrowUp dari BottomMenu (→ zone "content")
 * bisa terus menekan ArrowUp lagi untuk sampai ke Header, meski halaman saat ini
 * tidak punya elemen navigasi internal.
 *
 * Penggunaan:
 *   useSimplePageDpad();  // cukup di-call sekali di dalam komponen halaman
 */

import { useEffect } from "react";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

export function useSimplePageDpad() {
    const { activeZone, setZone } = useDpadNavigation();

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (activeZone !== "content") return;

            if (e.key === "ArrowUp") {
                e.preventDefault();
                setZone("header");
                return;
            }

            if (e.key === "ArrowDown") {
                e.preventDefault();
                setZone("bottom-menu");
                return;
            }
        };

        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, [activeZone, setZone]);
}
