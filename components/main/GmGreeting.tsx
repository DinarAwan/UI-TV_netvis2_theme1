"use client";
import { useDevice } from "@/providers/DeviceProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GmGreeting() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const okBtnRef = useRef<HTMLButtonElement>(null);
      const ctx = useDevice();
  const device = ctx?.device;
  const getContent = ctx?.getContent;

  const greetingTitle = getContent?.("greeting_title");
  const greetingText1  = getContent?.("greeting_text_1");
  const greetingText2  = getContent?.("greeting_text_2");
  const gmName  = getContent?.("gm_name");
  const department  = getContent?.("department");
  const gmImage   = getContent?.("gm_image");
  const gmImageByDrive = getValidImageUrlV2(gmImage);


    // Show popup on mount — fokuskan tombol OK setelah animasi tampil
    useEffect(() => {
        setMounted(true);
        const timer = setTimeout(() => {
            setIsOpen(true);
            // Fokuskan tombol OK agar remote langsung bisa menutup popup
            setTimeout(() => okBtnRef.current?.focus(), 50);
        }, 20);
        return () => clearTimeout(timer);
    }, []);

    // Close popup
    const closePopup = () => {
        setIsOpen(false);
        setTimeout(() => setMounted(false), 300); // wait exit animation
    };

    // Listen Enter / OK from TV Remote — hanya aktif saat popup mounted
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
        return () => window.removeEventListener("keydown", handleKeyDown);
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
                    {/* Close Button */}
                    {/* <button
                        onClick={closePopup}
                        className="absolute top-[1vw] right-[1vw] text-gray-500 hover:text-black cursor-pointer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw] fill-[#252525]" viewBox="0 0 256 256"><path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"></path></svg>
                    </button> */}

                    {/* Content */}

                    <div className="h-full w-full flex flex-col items-center gap-[1vw]">
                        <div className="flex w-full h-[90%] rounded-[.5vw] overflow-hidden">
                            <div className="w-1/2 h-full">
                                <div className="w-full h-full relative">
                                    <Image src={gmImageByDrive ?? "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="GM" fill className="object-cover object-center" />
                                </div>
                            </div>
                            <div className="w-1/2 h-full bg-white p-[2vw] flex items-center">
                                <div className="font-primary">
                                    <p className="text-[1.2vw] mb-[1vw]">{greetingTitle}</p>
                                    <p className="text-[1vw] leading-[120%] mb-[1vw]">{greetingText1}</p>
                                    <p className="text-[1vw] leading-[120%]">{greetingText2}</p>
                                    <div className="mt-[2vw]">
                                        <div className="relative w-[10vw] h-[5vw]">
                                            <Image src="/images/ttd.webp" alt="Signature" fill className="object-contain" />
                                        </div>
                                        <p className="text-[1.2vw]">{gmName}</p>
                                        <p className="text-[1vw] leading-[120%]">{department}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Tombol OK — jadi fokus utama saat popup muncul */}
                        <button
                            ref={okBtnRef}
                            onClick={closePopup}
                            onKeyDown={(e) => {
                                if (
                                    e.key === "Enter" ||
                                    e.key === "OK" ||
                                    e.keyCode === 13
                                ) {
                                    e.preventDefault();
                                    closePopup();
                                }
                            }}
                            tabIndex={0}
                            className="
                                text-[1vw] bg-white/80 text-[#252525] inline-block py-[.5vw] px-[2vw]
                                font-primary rounded-[.3vw] cursor-pointer
                                border-[.2vw] border-transparent
                                transition-all duration-150
                                focus:outline-none focus:border-[#252525] focus:bg-white focus:scale-105
                            "
                        >
                            Press <span className="font-bold">OK</span> to close
                        </button>
                    </div>

                </div>
            </div>
        </>
    )
}
