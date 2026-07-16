"use client"
import { useDevice } from "@/providers/DeviceProvider";
import Image from "next/image"
import { useEffect, useRef, useState } from "react";

export default function Header() {
    const ctx = useDevice();
    const device = ctx?.device;
    const activeLangId = ctx?.activeLangId;
    const setActiveLangId = ctx?.setActiveLangId;
    const [weather, setWeather] = useState<{
        city: string;
        temp: number;
        icon: string;
    } | null>(null);

    const langs = device?.property?.langs ?? [];
    const activeLang = langs.find((l: any) => l.id === activeLangId);

    const [showLangDropdown, setShowLangDropdown] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // === D-pad navigation state untuk dropdown bahasa ===
    const [langIndex, setLangIndex] = useState(0);
    const langButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const langToggleRef = useRef<HTMLButtonElement>(null);

    const [time, setTime] = useState("");

    const hasMultiLang = device?.profile?.object_profiles?.some(
        (p: any) => p.multi_lang === 1
    ) ?? false;

    //weather
    const lat = Number(device?.property?.latitude);
    const long = Number(device?.property?.longitude);

    const fetchWeather = async (forceRefresh = false) => {
        if (!lat || !long) return;

        try {
            const params = new URLSearchParams({
                latitude: lat.toString(),
                longitude: long.toString(),
                unit: "metric",
                refresh: forceRefresh ? "true" : "false",
            });
            const res = await fetch(`${process.env.NEXT_PUBLIC_TV_API_URL}/tv/weather?${params}`);
            if (!res.ok) throw new Error("Failed to fetch weather");
            const json = await res.json();
            setWeather({
                city: json.data.name,
                temp: Math.round(json.data.main.temp),
                icon: json.data.weather[0].icon,
            });
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchWeather(false);
        const interval = setInterval(() => fetchWeather(false), 30 * 60 * 1000);
        return () => clearInterval(interval);
    }, [lat, long]);

    //waktu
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

    // Tutup dropdown kalau klik di luar (tetap dipertahankan buat mouse/touch)
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowLangDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // === Auto-focus item bahasa yang aktif tiap kali dropdown dibuka / index berubah ===
    useEffect(() => {
        if (showLangDropdown) {
            langButtonRefs.current[langIndex]?.focus();
        }
    }, [showLangDropdown, langIndex]);

    // === Handle navigasi D-pad manual (panah + OK/Enter + back) ===
    useEffect(() => {
        if (!showLangDropdown) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setLangIndex((i) => Math.min(i + 1, langs.length - 1));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setLangIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter") {
                e.preventDefault();
                const lang = langs[langIndex];
                if (lang) {
                    setActiveLangId?.(lang.id);
                    setShowLangDropdown(false);
                    // kembalikan fokus ke tombol toggle setelah pilih
                    langToggleRef.current?.focus();
                }
            } else if (e.key === "Escape" || e.key === "Backspace") {
                e.preventDefault();
                setShowLangDropdown(false);
                langToggleRef.current?.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [showLangDropdown, langIndex, langs, setActiveLangId]);

    const now = new Date();
    const day = now.toLocaleDateString("en-US", { weekday: "long" });
    const date = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    const weatherIcon = weather ? `https://openweathermap.org/img/wn/${weather.icon}@2x.png` : "-";

    const openLangDropdown = () => {
        const activeIdx = langs.findIndex((l: any) => l.id === activeLangId);
        setLangIndex(activeIdx >= 0 ? activeIdx : 0);
        setShowLangDropdown((prev) => !prev);
    };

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
                            <p className="text-[1vw]">
                                {weather?.city ?? "Loading..."}
                            </p>
                            <div className="flex items-center gap-[.4vw]">
                                {weather && (
                                    <Image
                                        src={weatherIcon}
                                        alt="Weather"
                                        width={40}
                                        height={40}
                                    />
                                )}
                                <p className="text-[1.5vw]">
                                    {weather ? `${weather.temp}°` : "--°"}
                                </p>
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
                        {langs.length > 0 && hasMultiLang && (
                            <div
                                ref={dropdownRef}
                                className="font-primary flex flex-col items-end justify-center pr-[1vw] h-full relative"
                            >
                                <button
                                    ref={langToggleRef}
                                    onClick={openLangDropdown}
                                    className="flex items-center gap-[.4vw] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-[.3vw]"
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
                                        {langs.map((lang: any, idx: number) => (
                                            <button
                                                key={lang.id}
                                                ref={(el) => {
                                                    langButtonRefs.current[idx] = el;
                                                }}
                                                onClick={() => {
                                                    setActiveLangId?.(lang.id);
                                                    setShowLangDropdown(false);
                                                    langToggleRef.current?.focus();
                                                }}
                                                onMouseEnter={() => setLangIndex(idx)}
                                                className={`
                                                    w-full text-left px-[1vw] py-[.6vw] text-[1.1vw] flex items-center gap-[.5vw]
                                                    transition-colors duration-150 cursor-pointer
                                                    focus-visible:outline-none
                                                    ${idx === langIndex ? "bg-white/10" : ""}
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