"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useContentSource } from "@/lib/useContentSource";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

type CityItem = {
    name: string;
    gmt: string;
    image: string;
};

// Default city data
const DEFAULT_CITIES: CityItem[] = [
    {
        name: "Bali",
        gmt: "8",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=738&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Tokyo",
        gmt: "9",
        image: "https://images.unsplash.com/photo-1584660470766-20ac1a28c7fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Beijing",
        gmt: "8",
        image: "https://images.unsplash.com/photo-1603120527222-33f28c2ce89e?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Paris",
        gmt: "1",
        image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "Sydney",
        gmt: "11",
        image: "https://images.unsplash.com/photo-1709747373425-ac0312b95df2?q=80&w=536&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        name: "New York",
        gmt: "-5",
        image: "https://images.unsplash.com/photo-1524099163253-32b7f0256868?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

// Mapping lang_short (dari data property) -> ICU locale string
// Tambahin entry baru di sini kalau properti nambah bahasa lain
const LOCALE_MAP: Record<string, string> = {
    en: "en-US",
    id: "id-ID",
};

export default function InternationalTimeContent() {
    const source = useContentSource();

    // D-pad global zone
    const { activeZone, setZone } = useDpadNavigation();

    // jam realtime, update tiap detik
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    // Locale aktif, ikut activeLangId dari source. Fallback ke en-US
    // kalau lang_short belum ke-mapping atau source belum ready.
    const locale = useMemo(() => {
        const activeLang = source?.langs.find(
            (l) => l.id === source.activeLangId
        );
        const short = activeLang?.lang_short?.toLowerCase();

        return (short && LOCALE_MAP[short]) || "en-US";
    }, [source]);

    const cityData: CityItem[] = useMemo(() => {
        // objectContents dari useContentSource udah difilter ikut activeLangId
        // aktif, jadi di sini nggak perlu filter lang_id manual lagi
        const objectContents = source?.objectContents ?? [];

        const cityContents = objectContents.filter((item) =>
            item.object_field.startsWith("city_")
        );

        const grouped = cityContents.reduce<Record<string, CityItem>>(
            (acc, item) => {
                const match = item.object_field.match(
                    /^city_(name|gmt|image)_(\d+)$/
                );

                if (!match) return acc;

                const [, type, index] = match;

                if (!acc[index]) {
                    acc[index] = { name: "", gmt: "", image: "" };
                }

                acc[index][type as keyof CityItem] = item.object_value;

                return acc;
            },
            {}
        );

        const parsedData = Object.entries(grouped)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([, value]) => value);

        // If no data from source, use default cities
        return parsedData.length > 0 && parsedData.some(city => city.name)
            ? parsedData
            : DEFAULT_CITIES;
    }, [source]);

    // ── D-pad handler: halaman ini tidak punya navigasi internal ──
    // ArrowUp → header, ArrowDown → bottom-menu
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

    // helper utama: hitung Date sesuai offset GMT kota
    const getOffsetDate = (gmt: string) => {
        const offset = Number(gmt);
        const utc = now.getTime() + now.getTimezoneOffset() * 60 * 1000;
        return new Date(utc + offset * 60 * 60 * 1000);
    };

    const getTime = (gmt: string) =>
        getOffsetDate(gmt).toLocaleTimeString(locale, {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        });

    const getDate = (gmt: string) =>
        getOffsetDate(gmt).toLocaleDateString(locale, {
            weekday: "short",
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    const getDay = (gmt: string) =>
        getOffsetDate(gmt).toLocaleDateString(locale, {
            weekday: "long",
        });

    return (
        <section className="aspect-video w-full bg-gray-600 relative">
            <div className="absolute top-0 left-0 w-full h-[18vw] bg-[linear-gradient(180deg,rgba(37,37,37,1)_0%,rgba(37,37,37,0)_100%)] z-3"></div>
            <div className="absolute bottom-0 left-0 w-full h-[10vw] bg-[linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,0)_100%)] z-3"></div>

            <div className="h-full w-full flex">
                {cityData.map((city, idx) => (
                    <div
                        key={`${city.name}-${idx}`}
                        className="h-full bg-[#252525] relative"
                        style={{ width: `${100 / cityData.length}%` }}
                    >
                        {city.image && (
                            <Image
                                src={city.image}
                                alt={city.name}
                                fill
                                className="object-cover object-center"
                            />
                        )}
                        <div className="absolute top-0 left-0 bottom-0 right-0 bg-[#252525]/50 flex items-center justify-center">
                            <div className="text-center font-primary text-white">
                                <p className="text-[1.5vw] uppercase">{city.name}</p>
                                <p className="text-[2.5vw] uppercase">
                                    {getTime(city.gmt)}
                                </p>
                                <p className="text-[1vw] uppercase leading-[130%]">
                                    {getDay(city.gmt)}
                                    <br />
                                    <span className="text-[1vw]">
                                        {getDate(city.gmt)}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}