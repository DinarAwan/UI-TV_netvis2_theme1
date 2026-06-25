"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";
import { useDevice } from "@/providers/DeviceProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";

export default function TransportComponent() {
    const [space, setSpace] = useState(0);
    const ctx = useDevice();
    const device = ctx?.device;
    const getContent = ctx?.getContent;

    const transportScreen = getContent?.("transport_screen");
    const transportScrrenByDrive = getValidImageUrlV2(transportScreen);


    const transportImage1 = getContent?.("transport_image1");
    const transportImage1ByDrive = getValidImageUrlV2(transportImage1);

    const transportImage2 = getContent?.("transport_image2");
    const transportImage2ByDrive = getValidImageUrlV2(transportImage2)





    useEffect(() => {
        const updateSpace = () => {
            const vw = window.innerWidth;
            setSpace(vw * 0.01); // 5vw
        };

        updateSpace(); // initial
        window.addEventListener("resize", updateSpace);

        return () => window.removeEventListener("resize", updateSpace);
    }, []);
    return ( 
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* background  */}
                <div className="w-full h-full bg-[#252525] relative z-1">
                    <Image
                     src={transportScrrenByDrive ?? "https://images.unsplash.com/photo-1762848202036-896bc308354e?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
                     alt="Hero" 
                     fill 
                     className="object-cover" 
                    />
                </div>
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 px-[5vw]">
                    <div className="relative top-0 left-0 w-full h-[60%] mt-[11vw]">
                        <Swiper
                            navigation={{
                                nextEl: `.btn-next-img`,
                                prevEl: `.btn-prev-img`,
                            }}
                            modules={[Navigation]}
                            slidesPerView={2}
                            spaceBetween={space}
                            speed={1000}
                            className="mySwiper h-full! rounded-[1vw]"
                        >
                            <SwiperSlide>
                                <div className="w-full aspect-16/12 relative overflow-hidden rounded-[1vw]">
                                    <Image
                                     src={transportImage1ByDrive  ?? "/images/transport-promo.webp" }
                                     alt="Images" 
                                     fill className="object-cover z-1" 
                                    />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full aspect-16/12 relative overflow-hidden rounded-[1vw]">
                                    <Image
                                     src={transportImage2ByDrive  ?? "/images/transport-promo2.webp" }
                                     alt="Images" fill 
                                     className="object-cover z-1" 
                                    />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full aspect-16/12 relative overflow-hidden rounded-[1vw]">
                                    <Image src="/images/transport-promo.webp" alt="Images" fill className="object-cover z-1" />
                                </div>
                            </SwiperSlide>
                        </Swiper>
                        <div className="absolute top-1/2 right-[1vw] -translate-y-1/2 z-40 flex flex-col justify-end gap-[1vw]">
                            <button className="btn-prev-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-[2vw] h-[2vw]"
                                    viewBox="0 0 256 256"
                                >
                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                </svg>
                            </button>
                            <button className="btn-next-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw] transition-all duration-300 [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-[2vw] h-[2vw]"
                                    viewBox="0 0 256 256"
                                >
                                    <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}