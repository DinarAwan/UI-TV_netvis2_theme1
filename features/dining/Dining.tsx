"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Keyboard } from "swiper/modules";
import { useDevice } from "@/providers/DeviceProvider";
import { getValidImageUrlV2 } from "@/utils/getImageDriveUrl";

export default function DiningContent() {
    const [space, setSpace] = useState(0);
    const ctx = useDevice();
    const device = ctx?.device;
    const getContent = ctx?.getContent;

    const hotelDiningScrren = getContent?.("dining_screen");
    const hotelDiningScrrenByDrive = getValidImageUrlV2(hotelDiningScrren);

    const diningTitle1 = getContent?.("dining_title1");
    const diningText1 = getContent?.("dining_text1");
    const diningHarga1 = getContent?.("dining_harga1");
    const diningImage1 = getContent?.("dining_image1");
    const diningImage1ByDrive = getValidImageUrlV2(diningImage1);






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
                    <Image src={ hotelDiningScrrenByDrive ?? ""} alt="Hero" fill className="object-cover" />
                </div>
                {/* Inner Contect  */}
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 px-[5vw]">
                    <div className="relative top-0 left-0 w-full h-[60%] mt-[10vw]">
                        <Swiper
                            navigation={{
                                nextEl: `.btn-next-img`,
                                prevEl: `.btn-prev-img`,
                            }}
                            keyboard={{
                                enabled: true,
                            }}
                            modules={[Navigation, Keyboard]}
                            slidesPerView={3}
                            spaceBetween={space}
                            speed={1000}
                            className="mySwiper h-full! rounded-[1vw]"
                        >
                            <SwiperSlide>
                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image
                                     src={ diningImage1ByDrive ?? "https://images.unsplash.com/photo-1547928576-b822bc410bdf?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
                                     alt="Images" 
                                     fill className="object-cover z-1" 
                                    />
                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1.5vw] pt-[3vw] flex items-end justify-between bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                        <div className="w-[70%]">
                                            <p className="text-white text-[1.5vw] leading-[120%] mb-[.5vw]">{diningTitle1}</p>
                                            <p className="text-white text-[.8vw] leading-[120%]">{diningText1}</p>
                                        </div>
                                        <div className="w-[25%] font-primary text-white text-[1.5vw] text-end">
                                            <p className="leading-[100%]"><span className="text-[1vw]">IDR</span> {diningHarga1}K</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image
                                     src="https://images.unsplash.com/photo-1706650616334-97875fae8521?q=80&w=1530&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                                     alt="Images" 
                                     fill 
                                     className="object-cover z-1" 
                                    />
                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1.5vw] pt-[3vw] flex items-end justify-between bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                        <div className="w-[70%]">
                                            <p className="text-white text-[1.5vw] leading-[120%] mb-[.5vw]">Black Angus Tenderloin Steak</p>
                                            <p className="text-white text-[.8vw] leading-[120%]">Grilled tenderloin with vegetables, mashed potatoes, and choice of sauce.</p>
                                        </div>
                                        <div className="w-[25%] font-primary text-white text-[1.5vw] text-end">
                                            <p className="leading-[100%]"><span className="text-[1vw]">IDR</span> 385K</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image src="https://images.unsplash.com/photo-1607013251379-e6eecfffe234?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Images" fill className="object-cover z-1" />
                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1.5vw] pt-[3vw] flex items-end justify-between bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                        <div className="w-[70%]">
                                            <p className="text-white text-[1.5vw] leading-[120%] mb-[.5vw]">Double Cheese Beef Burger</p>
                                            <p className="text-white text-[.8vw] leading-[120%]">Juicy double beef patties layered with melted cheese, fresh lettuce, tomato, and house sauce in a toasted bun.</p>
                                        </div>
                                        <div className="w-[25%] font-primary text-white text-[1.5vw] text-end">
                                            <p className="leading-[100%]"><span className="text-[1vw]">IDR</span> 140K</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image src="https://i.pinimg.com/1200x/9c/50/81/9c5081348d5c6741ba1ec1935077c425.jpg" alt="Images" fill className="object-cover z-1" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full aspect-16/18 bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image src="https://i.pinimg.com/1200x/24/6c/66/246c667111538fd1ada780bc7d25e181.jpg" alt="Images" fill className="object-cover object-top z-1" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="w-full aspect-16/18 bg-white relative overflow-hidden rounded-[1vw]">
                                    <Image src="https://i.pinimg.com/1200x/b5/11/b6/b511b623a0da3737ece09da064fbcc62.jpg" alt="Images" fill className="object-cover object-top z-1" />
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
            </section >
        </>
    )
}