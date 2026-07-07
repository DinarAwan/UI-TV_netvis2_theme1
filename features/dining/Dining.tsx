"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Keyboard } from "swiper/modules";
import { useDevice } from "@/providers/DeviceProvider";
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
                        <Swiper
                            navigation={{
                                nextEl: `.btn-next-img`,
                                prevEl: `.btn-prev-img`,
                            }}
                            keyboard={{ enabled: true }}
                            modules={[Navigation, Keyboard]}
                            slidesPerView={3}
                            spaceBetween={space}
                            speed={1000}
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
                                        {/* <div className="w-full absolute bottom-0 font-primary z-[2] px-[1vw] pb-[1.5vw] pt-[3vw] flex items-end justify-between bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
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
                                        </div> */}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        <div className="absolute top-1/2 right-[1vw] -translate-y-1/2 z-40 flex flex-col justify-end gap-[1vw]">
                            <button className="btn-prev-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-[2vw] h-[2vw]"
                                    viewBox="0 0 256 256"
                                >
                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
                                </svg>
                            </button>
                            <button className="btn-next-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-[2vw] h-[2vw]"
                                    viewBox="0 0 256 256"
                                >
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