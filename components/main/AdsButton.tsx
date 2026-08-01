"use client"
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

// Attribute yang sama dipakai Header.tsx buat nentuin titik masuk/keluar
// navigasi D-pad antara Header <-> konten halaman Home. AdsButton adalah
// elemen focusable paling atas di Home, jadi ditandai boundary di sini.
const BOUNDARY_ATTR = "data-dpad-top-boundary";

export default function AdsButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);

    // D-pad zone navigation
    const { activeZone, isZone, setZone } = useDpadNavigation();

    // Begitu zone "content" aktif (mis. dari Header ArrowDown, atau dari
    // BottomMenu ArrowUp lewat useSimplePageDpad), pindahkan DOM focus asli
    // ke tombol Offer ini — supaya OK dari remote benar-benar mengenainya.
    useEffect(() => {
        if (isZone("content") && !mounted) {
            const t = setTimeout(() => triggerRef.current?.focus(), 50);
            return () => clearTimeout(t);
        }
    }, [activeZone, mounted]);

    const openPopup = () => {
        // Penting: kalau popup udah kebuka, jangan lakuin apa-apa lagi.
        // Fokus tetap ada di tombol ini selama popup terbuka (beda dari
        // GmGreeting yang nggak punya tombol pemicu), jadi tiap OK ditekan
        // — termasuk OK yang niatnya buat NUTUP — event-nya tetap kena
        // onKeyDown tombol ini duluan sebelum sampai ke listener window
        // yang nutup popup. Tanpa guard ini, openPopup bakal keReset state-nya
        // bareng closePopup di event yang sama dan bikin popup nggak
        // konsisten mau kebuka atau ketutup.
        if (mounted) return;
        setMounted(true);
        setZone("modal"); // kunci zone selama popup promo terbuka
        requestAnimationFrame(() => setIsOpen(true));
    };

    const closePopup = () => {
        setIsOpen(false);
        setZone("content"); // kembalikan zone, AdsButton akan di-focus lagi oleh effect di atas
        setTimeout(() => setMounted(false), 300);
    };

    // Set key yang dianggap "OK/tengah remote" — dipakai konsisten di
    // tombol buka (di bawah) maupun listener tutup popup (sudah ada
    // sebelumnya). Disatukan di sini biar nggak duplikat/ketinggalan salah satu.
    const isOkKey = (e: { key: any; keyCode: number }) =>
        e.key === "Enter" ||
        e.key === "NumpadEnter" ||
        e.key === "OK" ||
        e.keyCode === 13;

    useEffect(() => {
        if (!mounted) return;

        const handleKeyDown = (e: { key: any; keyCode: number; preventDefault: () => void; }) => {
            const key = e.key;

            if (
                key === "Enter" ||
                key === "NumpadEnter" ||
                key === "OK" ||
                key === "Escape" ||
                e.keyCode === 13
            ) {
                e.preventDefault();
                closePopup();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [mounted]);

    return (
        <>
            {/* Button  */}
            <div className="fixed z-60 bottom-[14vw] right-[5vw]">
                <button
                    ref={triggerRef}
                    tabIndex={-1}
                    onClick={openPopup}
                    // FIX: <button> di WebView ini TIDAK otomatis menerjemahkan
                    // keydown Enter/OK jadi click (beda dari browser desktop biasa).
                    // Tanpa onKeyDown ini, tombol OK di remote nggak akan pernah
                    // memanggil openPopup meski elemen ini sudah fokus.
                    onKeyDown={(e) => {
                        if (isOkKey(e)) {
                            e.preventDefault();
                            e.stopPropagation();
                            openPopup();
                        }
                    }}
                    {...{ [BOUNDARY_ATTR]: "true" }}
                    className="group relative cursor-pointer focus-visible:outline-none focus-visible:ring-[.25vw] focus-visible:ring-yellow-400 focus-visible:scale-105 transition-transform duration-200 rounded-[.5vw]"
                >
                    <div className="absolute -right-[.5vw] -top-[.5vw] z-10">
                        <div className="flex h-[1.8vw] w-[1.8vw] items-center justify-center">
                            <span className="absolute inline-flex h-[150%] w-[150%] animate-ping rounded-full bg-yellow-600 opacity-75"></span>
                            <span className="relative inline-flex h-full w-full items-center justify-center rounded-full bg-yellow-600 text-[1vw] font-bold text-white"></span>
                        </div>
                    </div>

                    <div className="relative overflow-hidden rounded-[.5vw] bg-white p-px shadow-[0_0.12vw_2.5vw_#CA8A04]">
                        <div className="relative flex items-center gap-[1vw] pl-[1vw] pr-[2vw] py-[1vw]">
                            <div className="relative flex items-center justify-center p-[.8vw] rounded-[.5vw] bg-[#252525] border-[.25vw] border-yellow-600 transition-transform duration-300 group-hover:scale-110">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2.5vw] h-[2.5vw] fill-white" viewBox="0 0 256 256"><path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08a13.69,13.69,0,0,1-4.5,10c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51Zm-64.09.36A16.63,16.63,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92-9.72-1-25.44-4-34.92-12.39a13.69,13.69,0,0,1-4.5-10A16.6,16.6,0,0,1,84.87,36.87ZM40,88h80v32H40Zm16,48h64v64H56Zm144,64H136V136h64Zm16-80H136V88h80v32Z"></path></svg>
                            </div>

                            <div className="flex flex-col items-start font-primary">
                                <span className="text-[1vw] font-medium text-[#252525]">Exclusive Offer</span>
                                <span className="text-[1.2vw] font-bold text-[#252525] uppercase w-[12vw] text-start leading-[110%]">Valentine Dinner Package</span>
                            </div>
                        </div>
                    </div>
                </button>

            </div>

            {mounted && (
                <div className="fixed inset-0 z-60 flex items-center justify-center">
                    {/* Overlay */}
                    <div
                        className={`absolute inset-0 bg-black/60 backdrop-blur-sm
                            transition-opacity duration-300
                            ${isOpen ? "opacity-100" : "opacity-0"}
                            `}
                    />

                    {/* Card */}
                    <div
                        className={`relative z-10 h-[90%]
                                overflow-hidden
                                transition-all duration-300 ease-out
                                ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"}
                                `}
                    >
                        {/* Close Button */}
                        {/* <button
                            onClick={closePopup}
                            className="absolute top-[1vw] right-[1vw] bg-white p-[.5vw] hover:text-black cursor-pointer z-10"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw] fill-[#252525]" viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                        </button> */}

                        {/* Content */}
                        <div className="flex flex-col items-center justify-center gap-[1vw] w-full h-full">
                            <div className="h-[80%] aspect-square relative shadow-xl rounded-[.5vw] overflow-hidden">
                                <Image src="https://i.pinimg.com/736x/91/59/2e/91592eb9ec276f933c405275027b099c.jpg" alt="Promo" fill className="object-cover object-center" />
                            </div>
                            <AdsClosePrompt isOpen={isOpen} onClose={closePopup} onOkKey={isOkKey} />
                        </div>

                    </div>
                </div>
            )}
        </>
    )
}

// Tombol tutup di dalam popup promo. Dipisah jadi komponen kecil supaya bisa
// auto-focus persis saat popup selesai animasi masuk (isOpen === true),
// sama seperti pola yang dipakai GmGreeting.
function AdsClosePrompt({
    isOpen,
    onClose,
    onOkKey,
}: {
    isOpen: boolean;
    onClose: () => void;
    onOkKey: (e: { key: any; keyCode: number }) => boolean;
}) {
    const ref = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const t = setTimeout(() => ref.current?.focus(), 50);
        return () => clearTimeout(t);
    }, [isOpen]);

    return (
        <button
            ref={ref}
            tabIndex={-1}
            onClick={onClose}
            onKeyDown={(e) => {
                if (onOkKey(e)) {
                    e.preventDefault();
                    onClose();
                }
            }}
            className="text-[1vw] bg-white/80 text-[#252525] inline-block py-[.5vw] px-[1vw] font-primary rounded-[.3vw] cursor-pointer outline-none focus-visible:ring-[.25vw] focus-visible:ring-yellow-400 transition-transform duration-150 focus-visible:scale-105"
        >
            Press “ OK ” to close popup
        </button>
    );
}