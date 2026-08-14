"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { useContentSource } from "@/lib/useContentSource";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";

type DiningItem = {
    title: string;
    text: string;
    harga: string;
    image: string;
};

// Default data - hanya image saja
const DEFAULT_DINING: DiningItem[] = [
    {
        title: "",
        text: "",
        harga: "",
        image: "https://images.unsplash.com/photo-1547928576-b822bc410bdf?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        harga: "",
        image: "https://images.unsplash.com/photo-1706650616334-97875fae8521?q=80&w=1530&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        harga: "",
        image: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        harga: "",
        image: "https://i.pinimg.com/1200x/9c/50/81/9c5081348d5c6741ba1ec1935077c425.jpg"
    },
    {
        title: "",
        text: "",
        harga: "",
        image: "https://i.pinimg.com/1200x/24/6c/66/246c667111538fd1ada780bc7d25e181.jpg"
    },
    {
        title: "",
        text: "",
        harga: "",
        image: "https://i.pinimg.com/1200x/b5/11/b6/b511b623a0da3737ece09da064fbcc62.jpg"
    }
];

export default function DiningContent() {
    const [space, setSpace] = useState(0);
    const source = useContentSource();
    const getContent = source?.getContent;

    const hotelDiningScrren = getContent?.("dining_screen");
    const hotelDiningScrrenByDrive = getValidImageUrlV2(hotelDiningScrren);

    // objectContents dari useContentSource udah difilter ikut activeLangId aktif,
    // jadi di sini nggak perlu filter lang_id lagi
    const objectContents = source?.objectContents ?? [];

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

    const parsedDiningData: DiningItem[] = Object.entries(diningItems)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as DiningItem);

    // Gunakan data dari sumber (device/profile) jika ada image, otherwise default
    const hasDiningData = parsedDiningData.length > 0 && parsedDiningData.some(item => item.image && item.image.trim() !== '');
    const diningData = hasDiningData ? parsedDiningData : DEFAULT_DINING;

    // Karena data slide hanya 2 jadi digandakan untuk bisa bergeser
    const slidesData: DiningItem[] = [...diningData, ...diningData];

    // Navigasi arrow akan muncul jika data lebih dari 3
    const hasArrows = slidesData.length > 3;

    // Integrasi D-pad zone global
    const { activeZone, previousZone, setZone } = useDpadNavigation();

    // Focus arrow navigation slider
    const [sliderFocus, setSliderFocus] = useState<"next" | "prev">("next");
    const nextBtnRef = useRef<HTMLButtonElement>(null);
    const prevBtnRef = useRef<HTMLButtonElement>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    useEffect(() => {
        if (activeZone !== "content") return;

        if (!hasArrows) {
            // Jika navigasi slider tidak ada focus langsung ke header
            setZone(previousZone === "header" ? "bottom-menu" : "header");
            return;
        }

        setSliderFocus("next");
        const t = setTimeout(() => nextBtnRef.current?.focus(), 50);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeZone, hasArrows]);

    // Handler keyboard khusus halaman dining. Hanya aktif saat zone global
    // "content" dan ada panah untuk dinavigasi.
    useEffect(() => {
        if (!hasArrows) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (activeZone !== "content") return;

            if (e.key === "ArrowUp") {
                e.preventDefault();
                if (sliderFocus === "next") {
                    // next → prev
                    setSliderFocus("prev");
                    prevBtnRef.current?.focus();
                } else {
                    // sudah di prev, paling atas → naik ke header
                    setZone("header");
                }
                return;
            }

            if (e.key === "ArrowDown") {
                e.preventDefault();
                if (sliderFocus === "prev") {
                    // prev → next
                    setSliderFocus("next");
                    nextBtnRef.current?.focus();
                } else {
                    // sudah di next, paling bawah → turun ke bottom-menu
                    setZone("bottom-menu");
                }
                return;
            }

            if (e.key === "Enter" || e.key === "NumpadEnter" || e.key === "OK" || e.keyCode === 13) {
                e.preventDefault();
                // Panah baru benar-benar menjalankan slide saat OK ditekan
                if (sliderFocus === "next") {
                    swiperRef.current?.slideNext();
                } else {
                    swiperRef.current?.slidePrev();
                }
                return;
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [activeZone, sliderFocus, hasArrows, setZone]);

    useEffect(() => {
        const updateSpace = () => {
            const vw = window.innerWidth;
            setSpace(vw * 0.01);
        };
        updateSpace();
        window.addEventListener("resize", updateSpace);
        return () => window.removeEventListener("resize", updateSpace);
    }, []);

    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* Background */}
                <div className="w-full h-full bg-[#252525] relative z-1">
                    <Image
                        src={hotelDiningScrrenByDrive ?? "https://images.unsplash.com/photo-1567745219000-b99afacf5ef6?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                        alt="Hero"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Inner Content */}
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 px-[5vw]">
                    <div className="relative top-0 left-0 w-full h-[60%] mt-[10vw]">
                        <Swiper
                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                            navigation={{
                                nextEl: `.btn-next-img`,
                                prevEl: `.btn-prev-img`,
                            }}
                            modules={[Navigation]}
                            slidesPerView={3}
                            spaceBetween={space}
                            speed={1000}
                            className="mySwiper h-full! rounded-[1vw]"
                        >
                            {slidesData.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                    <Image
                                        src={getValidImageUrlV2(item.image) ?? item.image}
                                        alt="Dining"
                                        fill
                                        className="object-cover z-1"
                                    />
                                    {/* Hanya tampilkan title/text/harga jika ada datanya */}
                                    {item.title && item.text && item.harga && (
                                        <div className="w-full absolute bottom-0 font-primary z-[2] px-[1vw] pb-[1.5vw] pt-[3vw] flex items-end justify-between bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                            <div className="w-[70%]">
                                                <p className="text-white text-[1.5vw] leading-[120%] mb-[.5vw]">
                                                    {item.title}
                                                </p>
                                                <p className="text-white text-[.8vw] leading-[120%]">
                                                    {item.text}
                                                </p>
                                            </div>
                                            <div className="w-[25%] font-primary text-white text-[1.5vw] text-end">
                                                <p className="leading-[100%]">
                                                    <span className="text-[1vw]">IDR</span> {item.harga}K
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </SwiperSlide>
                            ))}
                        </Swiper>

                        {hasArrows && (
                        <div className="absolute top-1/2 right-[1vw] -translate-y-1/2 z-40 flex flex-col justify-end gap-[1vw]">
                            <button
                                ref={prevBtnRef}
                                tabIndex={-1}
                                onClick={() => swiperRef.current?.slidePrev()}
                                className={`
                                    btn-prev-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw]
                                    transition-all duration-300 hover:bg-white hover:fill-black outline-none
                                    [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none
                                    ${activeZone === "content" && sliderFocus === "prev" ? "ring-[.25vw] ring-black" : ""}
                                `}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
                                </svg>
                            </button>
                            <button
                                ref={nextBtnRef}
                                tabIndex={-1}
                                onClick={() => swiperRef.current?.slideNext()}
                                className={`
                                    btn-next-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw]
                                    transition-all duration-300 outline-none
                                    [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none
                                    ${activeZone === "content" && sliderFocus === "next" ? "ring-[.25vw] ring-black" : ""}
                                `}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
                                </svg>
                            </button>
                        </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}