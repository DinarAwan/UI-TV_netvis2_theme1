"use client"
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

type OverviewSlide = {
    title: string;
    text: string;
    image: string;
};

type HotelFacility = {
    title: string;
    text: string;
    image: string;
};

type Accommodation = {
    sqm: string;
    capacity: string;
    bed_type: string;
    view: string;
    image: string;
};

type AroundUs = {
    title: string;
    image: string;
}

type Galery = {
    image: string;
}
type Policy = {
    image: string;
}

// Default data - hanya image saja
const DEFAULT_OVERVIEW: OverviewSlide[] = [
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

const DEFAULT_FACILITIES: HotelFacility[] = [
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1527142879-95b61a0b8226?q=80&w=1448&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1542766788-a2f588f447ee?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "",
        text: "",
        image: "https://images.unsplash.com/photo-1693578538512-fc66f318c833?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

const DEFAULT_ACCOMMODATIONS: Accommodation[] = [
    {
        sqm: "",
        capacity: "",
        bed_type: "",
        view: "",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        sqm: "",
        capacity: "",
        bed_type: "",
        view: "",
        image: "https://images.unsplash.com/photo-1729605412184-8d796f9c6f66?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

const DEFAULT_POLICIES: Policy[] = [
    { image: "https://images.unsplash.com/photo-1553369728-15ec6971afaf?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { image: "https://images.unsplash.com/photo-1570039227212-8f057f4751e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { image: "https://images.unsplash.com/photo-1585257546151-78041a410c25?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

const DEFAULT_AROUND_US: AroundUs[] = [
    { title: "", image: "https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { title: "", image: "https://images.unsplash.com/photo-1588625224664-a561c1f5f619?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { title: "", image: "https://images.unsplash.com/photo-1568906451957-71e1ab745cc2?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

const DEFAULT_GALLERY: Galery[] = [
    { image: "https://images.unsplash.com/photo-1529316275402-0462fcc4abd6?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { image: "https://images.unsplash.com/photo-1596178067639-5c6e68aea6dc?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { image: "https://images.unsplash.com/photo-1732162933717-e87940716e10?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

// Sub-zona lokal di dalam halaman hotel-info:
// "menu"   → fokus ada di daftar tab menu (kiri)
// "slider" → fokus ada di tombol navigasi slider (kanan)
type LocalZone = "menu" | "slider";

export default function HotelInfoComponent() {

    // MODIFIKASI: Ganti useDevice() dengan useContentSource()
    const source = useContentSource();
    const getContent = source?.getContent;
    const objectContents = source?.objectContents ?? [];

    // Integrasi dengan global D-pad zone provider
    const { activeZone, setZone } = useDpadNavigation();

    // Sub-zona lokal halaman ini
    const [localZone, setLocalZone] = useState<LocalZone>("menu");

    // Apakah user SUDAH pernah menavigasi masuk ke konten halaman ini via
    // remote (menekan Up dari bottom-menu / Down dari header)? Sebelum ini
    // true, tidak ada tombol menu yang boleh terlihat "aktif" — karena user
    // belum melakukan aksi apa pun, hanya baru berpindah page.
    const [hasInteracted, setHasInteracted] = useState(false);

    // Fokus sub-slider: "prev" atau "next". Panah tidak langsung menjalankan
    // slide saat di-highlight — hanya bergerak fokus. Slide baru jalan saat
    // OK ditekan pada panah yang sedang fokus.
    const [sliderFocus, setSliderFocus] = useState<"prev" | "next">("prev");
    const prevBtnRef = useRef<HTMLButtonElement>(null);
    const nextBtnRef = useRef<HTMLButtonElement>(null);

    const hotelInfoScreen = getContent?.("hotel_info_screen");
    const hotelInfoScrrenByDrive = getValidImageUrlV2(hotelInfoScreen);

    // MODIFIKASI: Hapus filter lang_id karena objectContents sudah difilter
    // oleh useContentSource
    // objectContents sekarang langsung dari source.objectContents

    // ── Overview
    const overviewContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("overview_")
    );
    const overviewSlides = overviewContents.reduce(
        (acc: Record<string, OverviewSlide>, item: any) => {
            const match = item.object_field.match(/^overview_(title|text|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { title: "", text: "", image: "" };
            acc[index][type as keyof OverviewSlide] = item.object_value;
            return acc;
        },
        {} as Record<string, OverviewSlide>
    );
    const parsedOverviewData: OverviewSlide[] = Object.entries(overviewSlides)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as OverviewSlide);
    
    // Use default if no data - check if there's at least one item with a non-empty image
    const hasOverviewData = parsedOverviewData.length > 0 && parsedOverviewData.some(item => item.image && item.image.trim() !== '');
    const overviewData = hasOverviewData ? parsedOverviewData : DEFAULT_OVERVIEW;

    // ── Hotel Facilities
    const hotelFacilitiesContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("hotel_facilities_")
    );
    const hotelFacilities = hotelFacilitiesContents.reduce(
        (acc: Record<string, HotelFacility>, item: any) => {
            const match = item.object_field.match(/^hotel_facilities_(title|text|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { title: "", text: "", image: "" };
            acc[index][type as keyof HotelFacility] = item.object_value;
            return acc;
        },
        {} as Record<string, HotelFacility>
    );
    const parsedFacilitiesData: HotelFacility[] = Object.entries(hotelFacilities)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as HotelFacility);
    
    const hasFacilitiesData = parsedFacilitiesData.length > 0 && parsedFacilitiesData.some(item => item.image && item.image.trim() !== '');
    const hotelFacilitiesData = hasFacilitiesData ? parsedFacilitiesData : DEFAULT_FACILITIES;

    // ── Hotel Accommodation
    const AccomodationContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("accommodation_")
    );
    const hotelAccommodation = AccomodationContents.reduce(
        (acc: Record<string, Accommodation>, item: any) => {
            const match = item.object_field.match(/^accommodation_(sqm|capacity|bed_type|view|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { sqm: "", capacity: "", bed_type: "", view: "", image: "" };
            acc[index][type as keyof Accommodation] = item.object_value;
            return acc;
        },
        {} as Record<string, Accommodation>
    );
    const parsedAccommodationData: Accommodation[] = Object.entries(hotelAccommodation)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as Accommodation);
    
    const hasAccommodationData = parsedAccommodationData.length > 0 && parsedAccommodationData.some(item => item.image && item.image.trim() !== '');
    const accommodationData = hasAccommodationData ? parsedAccommodationData : DEFAULT_ACCOMMODATIONS;

    // ── Hotel Around Us
    const AroundUsContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("around_us_")
    );
    const hotelAroundUs = AroundUsContents.reduce(
        (acc: Record<string, AroundUs>, item: any) => {
            const match = item.object_field.match(/^around_us_(title|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { title: "", image: "" };
            acc[index][type as keyof AroundUs] = item.object_value;
            return acc;
        },
        {} as Record<string, AroundUs>
    );
    const parsedAroundUsData: AroundUs[] = Object.entries(hotelAroundUs)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as AroundUs);
    
    const hasAroundUsData = parsedAroundUsData.length > 0 && parsedAroundUsData.some(item => item.image && item.image.trim() !== '');
    const aroundUsnData = hasAroundUsData ? parsedAroundUsData : DEFAULT_AROUND_US;

    // ── Hotel Gallery
    const GaleryContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("galeri_")
    );
    const hotelGalry = GaleryContents.reduce(
        (acc: Record<string, Galery>, item: any) => {
            const match = item.object_field.match(/^galeri_(image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { image: "" };
            acc[index][type as keyof Galery] = item.object_value;
            return acc;
        },
        {} as Record<string, Galery>
    );
    const parsedGaleriData: Galery[] = Object.entries(hotelGalry)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as Galery);
    
    const hasGaleriData = parsedGaleriData.length > 0 && parsedGaleriData.some(item => item.image && item.image.trim() !== '');
    const galeriData = hasGaleriData ? parsedGaleriData : DEFAULT_GALLERY;

    // ── Hotel Policy
    const PolicyContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("policies_")
    );
    const hotelPolicy = PolicyContents.reduce(
        (acc: Record<string, Policy>, item: any) => {
            const match = item.object_field.match(/^policies_(image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { image: "" };
            acc[index][type as keyof Policy] = item.object_value;
            return acc;
        },
        {} as Record<string, Policy>
    );
    const parsedPolicyData: Policy[] = Object.entries(hotelPolicy)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as Policy);
    
    const hasPolicyData = parsedPolicyData.length > 0 && parsedPolicyData.some(item => item.image && item.image.trim() !== '');
    const policyData = hasPolicyData ? parsedPolicyData : DEFAULT_POLICIES;

    // ── Tab state
    const [active, setActive] = useState("overview");

    const menu1 = getContent?.("hotel-info_menu_overview");
    const menu2 = getContent?.("hotel-info_menu_facilities");
    const menu3 = getContent?.("hotel-info_menu_accommodations");
    const menu4 = getContent?.("hotel-info_menu_policies");
    const menu5 = getContent?.("hotel-info_menu_around-us");
    const menu6 = getContent?.("hotel-info_menu_gallery");

    const menuList = [
        { value: "overview", label: menu1 || "Overview" },
        { value: "hotel-facilities", label: menu2 || "Hotel Facilities" },
        { value: "accommodations", label: menu3 || "Accommodations" },
        { value: "policies", label: menu4 || "Policies" },
        { value: "around-us", label: menu5 || "Around Us" },
        { value: "gallery", label: menu6 || "Gallery" },
    ];

    const menuButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [menuFocusIndex, setMenuFocusIndex] = useState(0);

    // Ref swiper supaya bisa kontrol slide via keyboard
    const swiperRef = useRef<SwiperType | null>(null);

    // ── Sinkronisasi: ketika global zone berubah ke "content", masuk ke sub-zona "menu"
    // dan fokuskan tombol menu yang terakhir aktif.
    useEffect(() => {
        if (activeZone === "content") {
            setHasInteracted(true); // sekarang baru boleh ada tombol yang tampil "aktif"
            setLocalZone("menu");
            // Fokus ke tombol menu yang sedang dipilih (sinkron dengan tab aktif)
            const idx = menuList.findIndex(m => m.value === active);
            const targetIdx = idx >= 0 ? idx : menuFocusIndex;
            setTimeout(() => {
                menuButtonRefs.current[targetIdx]?.focus();
            }, 50);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeZone]);

    /**
     * Handler keyboard utama halaman hotel-info.
     * Hanya aktif saat globalZone === "content".
     *
     * Sub-zona "menu" (daftar tab kiri):
     *   ArrowUp         → item menu sebelumnya; kalau sudah di atas → naik ke header (global zone "header")
     *   ArrowDown       → item menu berikutnya; kalau sudah di bawah → turun ke bottom-menu (global zone "bottom-menu")
     *   ArrowRight      → pindah ke sub-zona "slider" (kontrol swiper)
     *   Enter/OK        → aktifkan tab yang sedang di-fokus
     *
     * Sub-zona "slider" (tombol prev/next swiper):
     *   ArrowLeft       → slide sebelumnya
     *   ArrowRight      → slide berikutnya
     *   ArrowLeft (edge)→ kembali ke sub-zona "menu" (kalau sudah di slide pertama = tidak ada aksi lagi)
     *   ArrowDown       → turun ke bottom-menu
     *   ArrowUp         → kembali ke sub-zona "menu"
     */
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Hanya proses saat zona global adalah "content"
            if (activeZone !== "content") return;

            // ── Sub-zona MENU (kiri) ──
            if (localZone === "menu") {
                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    const next = menuFocusIndex + 1;
                    if (next >= menuList.length) {
                        // Sudah di bawah → turun ke bottom-menu
                        setZone("bottom-menu");
                    } else {
                        setMenuFocusIndex(next);
                        menuButtonRefs.current[next]?.focus();
                        // Aktifkan tab sekaligus saat gerak
                        setActive(menuList[next].value);
                    }
                    return;
                }

                if (e.key === "ArrowUp") {
                    e.preventDefault();
                    const prev = menuFocusIndex - 1;
                    if (prev < 0) {
                        // Sudah di atas → naik ke header
                        setZone("header");
                    } else {
                        setMenuFocusIndex(prev);
                        menuButtonRefs.current[prev]?.focus();
                        // Aktifkan tab sekaligus saat gerak
                        setActive(menuList[prev].value);
                    }
                    return;
                }

                if (e.key === "ArrowRight") {
                    e.preventDefault();
                    // Pindah ke zona slider — masuk lewat panah "prev" dulu
                    setSliderFocus("prev");
                    setLocalZone("slider");
                    return;
                }

                if (e.key === "Enter" || e.key === "OK" || e.keyCode === 13) {
                    e.preventDefault();
                    setActive(menuList[menuFocusIndex].value);
                    return;
                }

                if (e.key === "ArrowLeft") {
                    // Di zona menu, ArrowLeft tidak ada aksi (sudah di paling kiri)
                    e.preventDefault();
                    return;
                }

                return;
            }

            // ── Sub-zona SLIDER (kanan) ──
            if (localZone === "slider") {
                if (e.key === "ArrowRight") {
                    e.preventDefault();
                    // Cuma pindah fokus dari panah prev → next, tidak menjalankan slide
                    setSliderFocus("next");
                    return;
                }

                if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    if (sliderFocus === "next") {
                        // Dari panah next → mundur fokus ke panah prev
                        setSliderFocus("prev");
                    } else {
                        // Sudah di panah prev → kembali ke zona menu
                        setLocalZone("menu");
                        menuButtonRefs.current[menuFocusIndex]?.focus();
                    }
                    return;
                }

                if (e.key === "Enter" || e.key === "OK" || e.keyCode === 13) {
                    e.preventDefault();
                    // Panah baru benar-benar menjalankan slide saat OK ditekan
                    if (sliderFocus === "prev") {
                        if (swiperRef.current && !swiperRef.current.isBeginning) {
                            swiperRef.current.slidePrev();
                        }
                    } else {
                        swiperRef.current?.slideNext();
                    }
                    return;
                }

                if (e.key === "ArrowUp") {
                    e.preventDefault();
                    // Dari slider, naik → kembali ke menu
                    setLocalZone("menu");
                    menuButtonRefs.current[menuFocusIndex]?.focus();
                    return;
                }

                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    // Dari slider, bawah → turun ke bottom-menu
                    setZone("bottom-menu");
                    return;
                }

                return;
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [activeZone, localZone, menuFocusIndex, menuList, setZone, sliderFocus]);

    // ── Sinkronkan swiperRef tiap tab berubah (karena Swiper di-unmount/remount) ──
    // Kita handle via onSwiper callback di setiap Swiper instance.

    // Reset slide ke awal & reset local zone ke "menu" setiap tab berubah
    useEffect(() => {
        setLocalZone("menu");
    }, [active]);

    // Pindahkan DOM focus asli ke panah prev/next setiap kali sub-zona
    // "slider" aktif atau target fokusnya berganti. Dependensi `active`
    // penting karena Swiper (dan tombol panahnya) di-unmount/remount tiap
    // tab berganti, jadi ref lama sudah tidak valid dan harus difokus ulang.
    useEffect(() => {
        if (localZone !== "slider") return;
        const t = setTimeout(() => {
            if (sliderFocus === "prev") {
                prevBtnRef.current?.focus();
            } else {
                nextBtnRef.current?.focus();
            }
        }, 50);
        return () => clearTimeout(t);
    }, [localZone, sliderFocus, active]);

    // Ketika global zone pertama kali masuk ke "content" (dari bottom-menu → ArrowUp),
    // set zone global ke "content" dan fokus ke menu pertama.
    // Ini diperlukan karena BottomMenu belum tahu ada sub-zone di dalam content.
    useEffect(() => {
        if (activeZone === "bottom-menu") return; // Bukan urusan kita
        if (activeZone === "header") return;
        // activeZone === "content"
        // Sudah ditangani di effect atas
    }, [activeZone]);

    // Indikator visual: apakah halaman ini sedang aktif dalam kontrol D-pad
    const isContentActive = activeZone === "content";
    const isMenuZone = isContentActive && localZone === "menu";
    const isSliderZone = isContentActive && localZone === "slider";

    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* background */}
                <div className="w-full h-full bg-[#252525] relative z-10 pointer-events-none">
                    <Image
                        src={hotelInfoScrrenByDrive ?? "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                        alt="Hero"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="w-full h-full bg-[#252525]/70 absolute z-20 top-0 left-0 flex justify-center">
                    <div className="w-[calc(100%-10vw)] h-[65%] backdrop-blur-[.2vw] bg-white mt-[10vw]">
                        <div className="w-full h-full flex justify-between p-[2vw]">

                            {/* ── Daftar Tab Menu (kiri) ── */}
                            <div className="w-[20%]">
                                <p className="font-primary text-[2vw] uppercase text-[#252525] leading-[110%] mb-[2vw]">
                                    Hotel<br />Information
                                </p>
                                <div className="font-primary text-[#252525] text-[1.5vw] flex flex-col gap-[1vw]">
                                    {menuList.map((item, idx) => (
                                        <button
                                            key={item.value}
                                            ref={(el) => {
                                                menuButtonRefs.current[idx] = el;
                                            }}
                                            // Tandai tombol pertama sebagai boundary atas halaman ini
                                            // (dipakai header untuk deteksi ArrowUp dari konten → header)
                                            {...(idx === 0 ? { "data-dpad-top-boundary": "true" } : {})}
                                            tabIndex={-1}
                                            type="button"
                                            onClick={() => {
                                                setActive(item.value);
                                                setMenuFocusIndex(idx);
                                                setHasInteracted(true);
                                                // Klik mouse → masuk ke zona content > menu
                                                setZone("content");
                                                setLocalZone("menu");
                                            }}
                                            className={`
                                                border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw]
                                                transition-all duration-300 outline-none
                                                ${hasInteracted && active === item.value ? "bg-[#252525] text-white" : "border-[#252525]/50"}
                                                ${isMenuZone && menuFocusIndex === idx
                                                    ? "ring-[.2vw] ring-offset-[.1vw] ring-[#252525]"
                                                    : ""
                                                }
                                            `}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* ── Area Konten / Slider (kanan) ── */}
                            <div className="w-[70%]">

                                {/* Indikator visual zona slider aktif */}
                                {isSliderZone && (
                                    <div className="absolute inset-0 pointer-events-none z-40 rounded-[1vw] ring-[.2vw] ring-[#252525]/50" />
                                )}

                                {active === "overview" && (
                                    <div className="w-full! h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {overviewData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Overview"
                                                            fill
                                                            className="object-cover"
                                                        />
                                                        {item.title && item.text && (
                                                            <div className="w-full absolute bottom-0 p-[1vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                                <div className="w-1/2">
                                                                    <p className="text-white text-[1.5vw]">{item.title}</p>
                                                                    <p className="text-white text-[.8vw]">{item.text}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                                {active === "hotel-facilities" && (
                                    <div className="w-full! h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {hotelFacilitiesData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Facility"
                                                            fill
                                                            className="object-cover object-center z-1"
                                                        />
                                                        {item.title && item.text && (
                                                            <div className="w-full absolute bottom-0 font-primary z-2 p-[1vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                                <div className="w-1/2">
                                                                    <p className="text-white text-[1.5vw]">{item.title}</p>
                                                                    <p className="text-white text-[.8vw]">{item.text}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                                {active === "accommodations" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {accommodationData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Accommodation"
                                                            fill
                                                            className="object-cover object-center z-1"
                                                        />
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                                {active === "policies" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {policyData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Policy"
                                                            fill
                                                            className="object-cover object-center z-1"
                                                        />
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                                {active === "around-us" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {aroundUsnData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Around Us"
                                                            fill
                                                            className="object-cover object-center z-1"
                                                        />
                                                        {item.title && (
                                                            <div className="w-full absolute bottom-0 font-primary z-2 p-[1.5vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                                <div className="w-1/2">
                                                                    <p className="text-white text-[1.5vw]">{item.title}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                                {active === "gallery" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            allowTouchMove={false}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {galeriData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? item.image}
                                                            alt="Gallery"
                                                            fill
                                                            className="object-cover object-center z-1"
                                                        />
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <SliderControls isSliderZone={isSliderZone} sliderFocus={sliderFocus} prevBtnRef={prevBtnRef} nextBtnRef={nextBtnRef} />
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

/**
 * Komponen tombol prev/next Swiper.
 * Terpisah agar lebih rapi. Highlight hanya muncul di panah yang SEDANG
 * jadi target fokus (sliderFocus), bukan keduanya sekaligus — dan slide
 * baru benar-benar berjalan saat OK ditekan pada panah yang fokus itu
 * (ditangani di handleKeyDown induk), bukan begitu panah di-highlight.
 */
function SliderControls({
    isSliderZone,
    sliderFocus,
    prevBtnRef,
    nextBtnRef,
}: {
    isSliderZone: boolean;
    sliderFocus: "prev" | "next";
    prevBtnRef: React.RefObject<HTMLButtonElement | null>;
    nextBtnRef: React.RefObject<HTMLButtonElement | null>;
}) {
    return (
        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
            <button
                ref={prevBtnRef}
                tabIndex={-1}
                className={`
                    btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw]
                    transition-all duration-300 hover:bg-white hover:fill-black
                    outline-none
                    [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none
                    ${isSliderZone && sliderFocus === "prev" ? "bg-white/20 ring-[.2vw] ring-white" : ""}
                `}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                </svg>
            </button>
            <button
                ref={nextBtnRef}
                tabIndex={-1}
                className={`
                    btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw]
                    transition-all duration-300 hover:bg-white hover:fill-black
                    outline-none
                    [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none
                    ${isSliderZone && sliderFocus === "next" ? "bg-white/20 ring-[.2vw] ring-white" : ""}
                `}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>
                </svg>
            </button>
        </div>
    );
}