"use client"
import { useDevice } from "@/providers/DeviceProvider";
import Image from "next/image"
import { useEffect, useRef, useState } from "react";

export default function Header() {
    const ctx = useDevice();
    const device = ctx?.device;
    const activeLangId = ctx?.activeLangId;
    const setActiveLangId = ctx?.setActiveLangId;

    const langs = device?.property?.langs ?? [];
    const activeLang = langs.find((l: any) => l.id === activeLangId);

    const [showLangDropdown, setShowLangDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [time, setTime] = useState("");

    const hasMultiLang = device?.profile?.object_profiles?.some(
    (p: any) => p.multi_lang === 1
    ) ?? false;

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const formatter = new Intl.DateTimeFormat("en-GB", {
                timeZone: "Asia/Makassar",
                hour: "2-digit",
                minute: "2-digit",
            });
            setTime(formatter.format(now));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Tutup dropdown kalau klik di luar
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowLangDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const now = new Date();
    const day = now.toLocaleDateString("en-US", { weekday: "long" });
    const date = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    return (
        <>
            <header className="fixed top-0 left-0 w-full h-[9vw] z-50 py-[3vw]">
                <div className="flex justify-between items-center h-full px-[5vw]">
                    <div className="w-[20%] h-full relative">
                        <Image
                            src="/images/logo.webp"
                            alt="logo"
                            fill
                            className="object-contain invert brightness-0 w-[unset]! h-[150%]!"
                        />
                    </div>
                    <div className="w-[50%] text-white flex justify-end items-center gap-[1.5vw] h-full">

                        {/* Weather */}
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1vw]">Kuta, Bali</p>
                            <div className="flex items-end gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2.5vw] h-[2.5vw] fill-white" viewBox="0 0 256 256">
                                    <path d="M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM231.87,87.55a76,76,0,0,0-151.78.73A8.18,8.18,0,0,1,72,96l-.6,0A8.14,8.14,0,0,1,64,87.39a92.48,92.48,0,0,1,2.33-16.51,4,4,0,0,0-5-4.78A52.09,52.09,0,0,0,24,116.36C24.2,145.07,48.12,168,76.84,168h36.21L89.34,203.56a8,8,0,0,0,13.32,8.88L132.28,168H156A76.08,76.08,0,0,0,231.87,87.55Z" />
                                </svg>
                                <p className="text-[1.5vw]">28&deg;</p>
                            </div>
                        </div>

                        {/* Room */}
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1.4vw] font-medium">{device?.room?.name}</p>
                        </div>

                        
                        {/* Date */}
                        <div className="font-primary flex flex-col items-end justify-center border-r border-white/50 pr-[1vw] h-full">
                            <p className="text-[1vw] leading-[100%]">{day}</p>
                            <p className="text-[1.4vw] font-medium">{date}</p>
                        </div>

                        {/* Time */}
                        <div className="border-r border-white/50 pr-[1vw] h-full flex items-center">
                            <p className="font-secondary font-medium text-[2.5vw]">{time}</p>
                        </div>
                        {/* Language Selector */}
                        {langs.length > 0 && hasMultiLang &&(
                            <div
                                ref={dropdownRef}
                                className="font-primary flex flex-col items-end justify-center pr-[1vw] h-full relative"
                            >
                                <button
                                    onClick={() => setShowLangDropdown((prev) => !prev)}
                                    className="flex items-center gap-[.4vw] cursor-pointer"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw] stroke-white" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                                        <path d="M3.6 9h16.8" />
                                        <path d="M3.6 15h16.8" />
                                        <path d="M11.5 3a17 17 0 0 0 0 18" />
                                        <path d="M12.5 3a17 17 0 0 1 0 18" />
                                    </svg>
                                    <p className="text-[1.2vw] font-medium uppercase">
                                        {activeLang?.lang_short ?? "en"}
                                    </p>
                                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-[1vw] h-[1vw] stroke-white transition-transform duration-200 ${showLangDropdown ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M6 9l6 6l6 -6" />
                                    </svg>
                                </button>

                                {/* Dropdown */}
                                {showLangDropdown && (
                                    <div className="absolute top-full right-0 mt-[.5vw] bg-[#1a1a1a] border border-white/20 rounded-[.5vw] overflow-hidden min-w-[8vw] z-50">
                                        {langs.map((lang: any) => (
                                            <button
                                                key={lang.id}
                                                onClick={() => {
                                                    setActiveLangId?.(lang.id);
                                                    setShowLangDropdown(false);
                                                }}
                                                className={`
                                                    w-full text-left px-[1vw] py-[.6vw] text-[1.1vw] flex items-center gap-[.5vw]
                                                    hover:bg-white/10 transition-colors duration-150 cursor-pointer
                                                    ${activeLangId === lang.id ? "text-white font-medium" : "text-white/60"}
                                                `}
                                            >
                                                <span className="uppercase text-[.9vw] opacity-60">{lang.lang_short}</span>
                                                <span>{lang.lang}</span>
                                                {activeLangId === lang.id && (
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1vw] h-[1vw] stroke-white ml-auto" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M5 12l5 5l10 -10" />
                                                    </svg>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            </header>
        </>
    )
}