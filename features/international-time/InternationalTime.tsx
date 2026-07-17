"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useDevice } from "@/providers/DeviceProvider";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

type CityItem = {
    name: string;
    gmt: string;
    image: string;
};

type ObjectContentItem = {
    object_field: string;
    object_value: string;
    lang_id: string | number;
};

export default function InternationalTimeContent() {
    const ctx = useDevice();
    const device = ctx?.device;
    const activeLangId = ctx?.activeLangId;

    // D-pad global zone
    const { activeZone, setZone } = useDpadNavigation();

    // jam realtime, update tiap detik
    const [now, setNow] = useState(new Date());
    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(interval);
    }, []);

    const cityData: CityItem[] = useMemo(() => {
        const rawObjectContents = (device?.profile?.object_contents ?? []) as ObjectContentItem[];

        const objectContents = rawObjectContents.filter(
            (item) => item.lang_id === activeLangId
        );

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

        return Object.entries(grouped)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([, value]) => value);
    }, [device, activeLangId]);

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
        getOffsetDate(gmt).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        });

    const getDate = (gmt: string) =>
        getOffsetDate(gmt).toLocaleDateString("en-US", {
            weekday: "short",
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    const getDay = (gmt: string) =>
        getOffsetDate(gmt).toLocaleDateString("en-US", {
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
                                    <span className="text-[1.5vw]">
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