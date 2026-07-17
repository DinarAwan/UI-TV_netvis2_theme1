"use client";

/**
 * Layout untuk route group (pages)
 *
 * Route group ini dipakai untuk preview/development halaman-halaman UI TV
 * tanpa devicePath. Provider dibungkus di sini agar semua komponen yang
 * menggunakan useDpadNavigation() dan useDevice() tidak throw error.
 *
 * DeviceProvider diisi dengan device=null (komponen sudah handle null).
 * DpadNavigationProvider menyediakan context navigasi D-pad remote TV.
 */

import { DeviceProvider } from "@/providers/DeviceProvider";
import { DpadNavigationProvider } from "@/providers/DpadNavigationProvider";
import Header from "@/components/main/Header";
import BottomMenu from "@/components/main/BottomMenu";

export default function PagesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DeviceProvider device={null}>
            <DpadNavigationProvider>
                <Header />
                {children}
                <BottomMenu />
            </DpadNavigationProvider>
        </DeviceProvider>
    );
}
