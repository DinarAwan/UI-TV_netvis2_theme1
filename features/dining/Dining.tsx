"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { useDevice } from "@/providers/DeviceProvider";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";

type DiningItem = {
    title: string;
    text: string;
    harga: string;
    image: string;
};

export default function DiningContent() {
    const [space, setSpace] = useState(0);
    const ctx = useDevice();
    const device = ctx?.device;
    const getContent = ctx?.getContent;
    const activeLangId = ctx?.activeLangId;

    // D-pad global zone
    const { activeZone, setZone } = useDpadNavigation();

    // Ref swiper untuk kontrol via keyboard
    const swiperRef = useRef<SwiperType | null>(null);

    const hotelDiningScrren = getContent?.("dining_screen");
    const hotelDiningScrrenByDrive = getValidImageUrlV2(hotelDiningScrren);

    // Filter object_contents berdasarkan lang aktif
    const objectContents = (device?.profile?.object_contents ?? []).filter(
        (item: any) => item.lang_id === activeLangId
    );

    // ── Dining Items ────
    const diningContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("dining_")
    );

    const diningItems = diningContents.reduce(
        (acc: Record<string, DiningItem>, item: any) => {
            const match = item.object_field.match(/^dining_(title|text|harga|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { title: "", text: "", harga: "", image: "" };
            acc[index][type as keyof DiningItem] = item.object_value;
            return acc;
        },
        {} as Record<string, DiningItem>
    );

    const diningData: DiningItem[] = Object.entries(diningItems)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as DiningItem);

    useEffect(() => {
        const updateSpace = () => {
            const vw = window.innerWidth;
            setSpace(vw * 0.01);
        };
        updateSpace();
        window.addEventListener("resize", updateSpace);
        return () => window.removeEventListener("resize", updateSpace);
    }, []);

    // ── D-pad handler ──
    // ArrowLeft  → slide sebelumnya
    // ArrowRight → slide berikutnya
    // ArrowUp    → naik ke header
    // ArrowDown  → turun ke bottom-menu
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (activeZone !== "content") return;

            if (e.key === "ArrowRight") {
                e.preventDefault();
                swiperRef.current?.slideNext();
                return;
            }

            if (e.key === "ArrowLeft") {
                e.preventDefault();
                swiperRef.current?.slidePrev();
                return;
            }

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

    // Indikator visual: apakah konten ini sedang aktif
    const isContentActive = activeZone === "content";

    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* Background */}
                <div className="w-full h-full bg-[#252525] relative z-1">
                    <Image
                        src={hotelDiningScrrenByDrive ?? ""}
                        alt="Hero"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Inner Content */}
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 px-[5vw]">
                    <div className="relative top-0 left-0 w-full h-[60%] mt-[10vw]">
                        {/* Indikator visual zona aktif */}
                        {isContentActive && (
                            <div className="absolute inset-0 pointer-events-none z-50 rounded-[1vw] ring-[.15vw] ring-white/40" />
                        )}
                        <Swiper
                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                            navigation={{
                                nextEl: `.dining-btn-next`,
                                prevEl: `.dining-btn-prev`,
                            }}
                            modules={[Navigation]}
                            slidesPerView={3}
                            spaceBetween={space}
                            speed={1000}
                            allowTouchMove={false}
                            className="mySwiper h-full! rounded-[1vw]"
                        >
                            {diningData.map((item, index) => (
                                <SwiperSlide key={index}>
                                    <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                        <Image
                                            src={getValidImageUrlV2(item.image) ?? ""}
                                            alt={item.title}
                                            fill
                                            className="object-cover z-[1]"
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="absolute top-1/2 right-[1vw] -translate-y-1/2 z-40 flex flex-col justify-end gap-[1vw]">
                            <button
                                tabIndex={-1}
                                className={`dining-btn-prev border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none ${isContentActive ? "opacity-100" : "opacity-60"}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
                                </svg>
                            </button>
                            <button
                                tabIndex={-1}
                                className={`dining-btn-next border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none ${isContentActive ? "opacity-100" : "opacity-60"}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}