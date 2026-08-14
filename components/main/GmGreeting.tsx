"use client";
import { useDevice } from "@/providers/DeviceProvider";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GmGreeting() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    // D-pad zone navigation — popup ini mengunci zone ke "modal" selama
    // terbuka, supaya BottomMenu/Header di baliknya tidak ikut merebut focus.
    const { setZone } = useDpadNavigation();

    const ctx = useDevice();
    const device = ctx?.device;
    const getContent = ctx?.getContent;

    const greetingTitle = getContent?.("greeting_title");
    const greetingText1 = getContent?.("greeting_text_1");
    const greetingText2 = getContent?.("greeting_text_2");
    const gmName = getContent?.("gm_name");
    const department = getContent?.("department");
    const gmImage = getContent?.("gm_image");
    const gmImageByDrive = getValidImageUrlV2(gmImage);

    // Default values jika tidak ada data dari device
    const defaultTitle = "Dear Valued Guest";
    const defaultText1 = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique pariatur in hic fugit quae dicta iste rem aut accusamus culpa.";
    const defaultText2 = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique pariatur in hic fugit quae dicta iste rem aut accusamus culpa ex, ipsum aspernatur sunt qui accusantium voluptatum laudantium earum maiores soluta iure repudiandae. Eveniet sunt nemo suscipit ad, temporibus magni voluptas accusamus.";
    const defaultGmName = "Yoga Ekatanaya";
    const defaultDepartment = "General Manager";
    const defaultImage = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    // Show popup on mount — kunci zone ke "modal" begitu popup ini muncul
    useEffect(() => {
        setMounted(true);
        setZone("modal");
        const timer = setTimeout(() => setIsOpen(true), 20);
        return () => clearTimeout(timer);
    }, []);

    // Begitu popup selesai animasi masuk, pindahkan DOM focus ke tombol
    // tutup — ini yang membuat tombol OK remote TV benar-benar mengenai
    // tombol ini (bukan cuma tertangkap oleh listener window di bawah).
    useEffect(() => {
        if (!isOpen) return;
        const t = setTimeout(() => closeButtonRef.current?.focus(), 50);
        return () => clearTimeout(t);
    }, [isOpen]);

    // Close popup — lepaskan zone "modal" dan kembalikan fokus ke bottom-menu
    const closePopup = () => {
        setIsOpen(false);
        setZone("bottom-menu");
        setTimeout(() => setMounted(false), 300); // wait exit animation
    };

    const isOkKey = (e: { key: any; keyCode: number }) =>
        e.key === "Enter" ||
        e.key === "NumpadEnter" ||
        e.key === "OK" ||
        e.key === "Escape" ||
        e.keyCode === 13;

    // Fallback: tetap dengarkan keydown di window, untuk remote yang
    // mengirim event global alih-alih klik ke elemen yang sedang focus.
    useEffect(() => {
        if (!mounted) return;

        const handleKeyDown = (e: { key: any; keyCode: number; preventDefault: () => void; }) => {
            if (isOkKey(e)) {
                e.preventDefault();
                closePopup();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [mounted]);

    if (!mounted) return null;

    return (
        <>
            <div className="fixed inset-0 z-65 flex items-center justify-center">
                {/* Overlay */}
                <div
                    className={`absolute inset-0 bg-black/60 backdrop-blur-sm
                        transition-opacity duration-300
                        ${isOpen ? "opacity-100" : "opacity-0"}
                    `}
                />

                {/* Card */}
                <div
                    className={`relative z-10 h-[75%] aspect-square rounded-[.5vw]
                    shadow-xl overflow-hidden
                    transition-all duration-300 ease-out
                    ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"}
                    `}
                >
                    {/* Content */}
                    <div className="h-full w-full flex flex-col items-center gap-[1vw]">
                        <div className="flex w-full h-[90%] rounded-[.5vw] overflow-hidden">
                            <div className="w-1/2 h-full">
                                <div className="w-full h-full relative">
                                    <Image 
                                        src={gmImageByDrive ?? defaultImage} 
                                        alt="GM" 
                                        fill 
                                        className="object-cover object-center" 
                                    />
                                </div>
                            </div>
                            <div className="w-1/2 h-full bg-white p-[2vw] flex items-center">
                                <div className="font-primary">
                                    <p className="text-[1.2vw] mb-[1vw]">{greetingTitle || defaultTitle}</p>
                                    <p className="text-[1vw] leading-[120%] mb-[1vw]">{greetingText1 || defaultText1}</p>
                                    <p className="text-[1vw] leading-[120%]">{greetingText2 || defaultText2}</p>
                                    <div className="mt-[2vw]">
                                        <div className="relative w-[10vw] h-[5vw]">
                                            <Image src="/images/ttd.webp" alt="Signature" fill className="object-contain" />
                                        </div>
                                        <p className="text-[1.2vw]">{gmName || defaultGmName}</p>
                                        <p className="text-[1vw] leading-[120%]">{department || defaultDepartment}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button
                            ref={closeButtonRef}
                            tabIndex={-1}
                            onClick={closePopup}
                            onKeyDown={(e) => {
                                if (isOkKey(e)) {
                                    e.preventDefault();
                                    closePopup();
                                }
                            }}
                            className="text-[1vw] bg-white/80 text-[#252525] inline-block py-[.5vw] px-[1vw] font-primary rounded-[.3vw] cursor-pointer outline-none focus-visible:ring-[.25vw] focus-visible:ring-yellow-400 transition-transform duration-150 focus-visible:scale-105"
                        >
                            Press “ OK ” to close popup
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}