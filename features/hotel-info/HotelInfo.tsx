"use client"
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { useDevice } from "@/providers/DeviceProvider";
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
    bed_type : string;
    view : string;
    image: string;
};

type AroundUs = {
    title: string;
    image: string;
}

type Galery = {
    image: string;
}



export default function HotelInfoComponent() {

    const ctx = useDevice();
    const device = ctx?.device;
    const getContent = ctx?.getContent;
    const activeLangId = ctx?.activeLangId;

    const hotelInfoScreen = getContent?.("hotel_info_screen");
    const hotelInfoScrrenByDrive = getValidImageUrlV2(hotelInfoScreen);

    // Filter lang aktif
    const objectContents = (device?.profile?.object_contents ?? []).filter(
        (item: any) => item.lang_id === activeLangId
    );

    // ── Overview
    const overviewContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("overiview_")
    );

   const overviewSlides = overviewContents.reduce(
    (acc: Record<string, OverviewSlide>, item: any) => {
        const match = item.object_field.match(/^overiview_(title|text|image)(\d+)$/);
        if (!match) return acc;
        const [, type, index] = match;
        if (!acc[index]) acc[index] = { title: "", text: "", image: "" };
        acc[index][type as keyof OverviewSlide] = item.object_value;
        return acc;
    },
    {} as Record<string, OverviewSlide>
);
    const overviewData: OverviewSlide[] = Object.entries(overviewSlides)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as OverviewSlide);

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

    const hotelFacilitiesData: HotelFacility[] = Object.entries(hotelFacilities)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as HotelFacility);

    // ── Hotel Accomodation
        const AccomodationContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("accommodation_")
    );
   const hotelAccommodation = AccomodationContents.reduce(
        (acc: Record<string, Accommodation>, item: any) => {
            const match = item.object_field.match(/^accommodation_(sqm|capacity|bed_type|view|image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = { sqm: "", capacity: "",bed_type: "", view:"", image: "" };
            acc[index][type as keyof Accommodation] = item.object_value;
            return acc;
        },
        {} as Record<string, Accommodation>
    );
    const accommodationData: Accommodation[] = Object.entries(hotelAccommodation)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as Accommodation);



    // ── Hotel Arround US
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
    const aroundUsnData: AroundUs[] = Object.entries(hotelAroundUs)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as AroundUs);


    // ── Hotel Galery
     const GaleryContents = objectContents.filter((item: any) =>
        item.object_field.startsWith("galeri_")
    );

    const hotelGalry = GaleryContents.reduce(
        (acc: Record<string, Galery>, item: any) => {
            const match = item.object_field.match(/^galeri_(image)_(\d+)$/);
            if (!match) return acc;
            const [, type, index] = match;
            if (!acc[index]) acc[index] = {  image: "" };
            acc[index][type as keyof Galery] = item.object_value;
            return acc;
        },
        {} as Record<string, Galery>
    );
    const galeriData: Galery[] = Object.entries(hotelGalry)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([, value]) => value as Galery);

    // ── Tab state ─────
    const [active, setActive] = useState("overview");
    const handleKeyActivate = (e: React.KeyboardEvent<HTMLButtonElement>, value: string) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActive(value);
        }
    };
    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* background  */}
                <div className="w-full h-full bg-[#252525] relative z-10 pointer-events-none">
                    <Image src={hotelInfoScrrenByDrive ?? "https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="Hero" fill className="object-cover" />
                </div>
                <div className="w-full h-full bg-[#252525]/70 absolute z-20 top-0 left-0 flex justify-center">
                    <div className="w-[calc(100%-10vw)] h-[65%] backdrop-blur-[.2vw] bg-white mt-[10vw]">
                        <div className="w-full h-full flex justify-between p-[2vw]">
                            <div className="w-[20%]">
                                <p className="font-primary text-[2vw] uppercase text-[#252525] leading-[110%] mb-[2vw]">Hotel<br />Information</p>
                                <div className="font-primary text-[#252525] text-[1.5vw] flex flex-col gap-[1vw]">
                                    <button
                                        type="button"
                                        onClick={() => setActive("overview")}
                                        onKeyDown={(e) => handleKeyActivate(e, "overview")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "overview" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Overview
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive("hotel-facilities")}
                                        onKeyDown={(e) => handleKeyActivate(e, "hotel-facilities")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "hotel-facilities" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Hotel Facilities
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive("accommodations")}
                                        onKeyDown={(e) => handleKeyActivate(e, "accommodations")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "accommodations" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Accommodations
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive("policies")}
                                        onKeyDown={(e) => handleKeyActivate(e, "policies")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "policies" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Policies
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive("around-us")}
                                        onKeyDown={(e) => handleKeyActivate(e, "around-us")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "around-us" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Around Us
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive("gallery")}
                                        onKeyDown={(e) => handleKeyActivate(e, "gallery")}
                                        className={`border-[.15vw] border-[#252525] px-[1vw] py-[.3vw] rounded-[.5vw] transition-all duration-300
                                            focus-visible:outline-none focus-visible:ring-[.2vw] focus-visible:ring-[#252525]
                                            ${active === "gallery" ? "bg-[#252525] text-white" : "border-[#252525]/50"}`
                                        }>
                                        Gallery
                                    </button>
                                </div>
                            </div>
                            <div className="w-[70%]">
                                {active === "overview" && (
                                    <div className="w-full! h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >

                                            {overviewData.map((item, index) => (
                                            <SwiperSlide key={index}>
                                                <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                                    <Image
                                                        src={getValidImageUrlV2(item.image) ?? ""}
                                                        alt={item.title}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                    <div className="w-full absolute bottom-0 p-[1vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                    <div className="w-1/2">
                                                        <p className="text-white text-[1.5vw]">
                                                        {item.title}
                                                        </p>

                                                        <p className="text-white text-[.8vw]">
                                                        {item.text}
                                                        </p>
                                                    </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}

                                {active === "hotel-facilities" && (
                                    <div className="w-full! h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                             {hotelFacilitiesData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                    <div className="w-full h-full relative overflow-hidden rounded-[1vw]">
                                                        <Image
                                                            src={getValidImageUrlV2(item.image) ?? ""}
                                                            alt={item.title}
                                                            fill
                                                            className="object-cover object-center z-[1]"
                                                        />
                                                        {/* Overlay gradient + teks — harus absolute dan z lebih tinggi dari image */}
                                                        <div className="w-full absolute bottom-0 font-primary z-2 p-[1vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                            <div className="w-1/2">
                                                                <p className="text-white text-[1.5vw]">{item.title}</p>
                                                                <p className="text-white text-[.8vw]">{item.text}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}

                                {active === "accommodations" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {accommodationData.map((item, index) => (
                                            <SwiperSlide key={index}>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src={getValidImageUrlV2(item.image) ?? ""} alt="Images" fill className="object-cover object-center z-1" />
                                                    <div className="w-full absolute bottom-0 font-primary z-2 p-[1vw] h-[40%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                        <div className="w-[80%] ps-[1vw]">
                                                            <p className="text-white text-[1.5vw] uppercase mb-[1vw] inline-block after:content-[''] after:block after:w-[50%] after:h-[.1vw] after:bg-white after:mt-[.5vw]">Standart Room</p>
                                                            <ul className="flex items-center gap-[1.5vw] mb-[1vw]">
                                                                <li className="flex items-center gap-[.5vw]">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.4vw] h-[1.4vw] fill-white" viewBox="0 0 256 256"><path d="M216,48V96a8,8,0,0,1-16,0V67.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM106.34,138.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l50.35-50.34a8,8,0,0,0-11.32-11.32Z"></path></svg>
                                                                    <p className="text-white text-[1.1vw]">{item.sqm}</p>
                                                                </li>
                                                                <li className="flex items-center gap-[.5vw]">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.4vw] h-[1.4vw] fill-white" viewBox="0 0 256 256"><path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"></path></svg>
                                                                    <p className="text-white text-[1.1vw]">{item.capacity}</p>
                                                                </li>
                                                                <li className="flex items-center gap-[.5vw]">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.4vw] h-[1.4vw] fill-white" viewBox="0 0 256 256"><path d="M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z"></path></svg>
                                                                    <p className="text-white text-[1.1vw]">{item.bed_type}</p>
                                                                </li>
                                                                <li className="flex items-center gap-[.5vw]">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.4vw] h-[1.4vw] fill-white" viewBox="0 0 256 256"><path d="M237.2,151.87v0a47.1,47.1,0,0,0-2.35-5.45L193.26,51.8a7.82,7.82,0,0,0-1.66-2.44,32,32,0,0,0-45.26,0A8,8,0,0,0,144,55V80H112V55a8,8,0,0,0-2.34-5.66,32,32,0,0,0-45.26,0,7.82,7.82,0,0,0-1.66,2.44L21.15,146.4a47.1,47.1,0,0,0-2.35,5.45v0A48,48,0,1,0,112,168V96h32v72a48,48,0,1,0,93.2-16.13ZM76.71,59.75a16,16,0,0,1,19.29-1v73.51a47.9,47.9,0,0,0-46.79-9.92ZM64,200a32,32,0,1,1,32-32A32,32,0,0,1,64,200ZM160,58.74a16,16,0,0,1,19.29,1l27.5,62.58A47.9,47.9,0,0,0,160,132.25ZM192,200a32,32,0,1,1,32-32A32,32,0,0,1,192,200Z"></path></svg>
                                                                    <p className="text-white text-[1.1vw]">{item.view}</p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>                                              
                                            ))}
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}

                                {active === "policies" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            <SwiperSlide>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src="https://images.unsplash.com/photo-1553369728-15ec6971afaf?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Images" fill className="object-cover object-center z-1" />
                                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1vw] pt-[3vw] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                        <div className="w-1/2">
                                                            <p className="text-white text-[1.5vw] uppercase">Check-in & Check-out</p>
                                                            <p className="text-white text-[1.2vw]">Check-in: from 02.00 PM | Check-out: until 12.00 PM</p>
                                                            <ul className="text-white text-[.8vw] mt-[.5vw] list-disc ml-[1vw]">
                                                                <li>Early check-in and late check-out are subject to availability.</li>
                                                                <li>A valid ID or passport is required upon check-in.</li>
                                                                <li>Additional charges may apply for extended stays beyond check-out time.</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            <SwiperSlide>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src="https://images.unsplash.com/photo-1570039227212-8f057f4751e4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Images" fill className="object-cover object-center z-1" />
                                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1vw] pt-[3vw] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                        <div className="w-1/2">
                                                            <p className="text-white text-[1.5vw] uppercase">No Smoking Policy</p>
                                                            {/* <p className="text-white text-[1.2vw]">Check-in: from 02.00 PM | Check-out: until 12.00 PM</p> */}
                                                            <ul className="text-white text-[.8vw] mt-[.5vw] list-disc ml-[1vw]">
                                                                <li>All rooms are strictly non-smoking.</li>
                                                                <li>Smoking is permitted only in designated outdoor areas.</li>
                                                                <li>A cleaning fee will be charged for smoking inside the room.</li>
                                                                <li>Please help us maintain a fresh and comfortable environment for all guests.</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            <SwiperSlide>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src="https://images.unsplash.com/photo-1585257546151-78041a410c25?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Images" fill className="object-cover object-center z-1" />
                                                    <div className="w-full absolute bottom-0 font-primary z-2 px-[1vw] pb-[1vw] pt-[3vw] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                        <div className="w-1/2">
                                                            <p className="text-white text-[1.5vw] uppercase">Safety & Guest Conduct Policy</p>
                                                            {/* <p className="text-white text-[1.2vw]">Check-in: from 02.00 PM | Check-out: until 12.00 PM</p> */}
                                                            <ul className="text-white text-[.8vw] mt-[.5vw] list-disc ml-[1vw]">
                                                                <li>Quiet hours are from 10:00 PM to 7:00 AM.</li>
                                                                <li>Guests are responsible for any damage caused during their stay.</li>
                                                                <li>Please keep personal belongings secured at all times.</li>
                                                                <li>The hotel is not responsible for lost or unattended items.</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}

                                {active === "around-us" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {aroundUsnData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src={getValidImageUrlV2(item.image) ?? "https://images.unsplash.com/photo-1571984405176-5958bd9ac31d?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="Images" fill className="object-cover object-center z-1" />
                                                    <div className="w-full absolute bottom-0 font-primary z-2 p-[1.5vw] h-[30%] flex items-end bg-[linear-gradient(180deg,rgba(37,37,37,0)_0%,rgb(37_37_37/74%)_79%)]">
                                                        <div className="w-1/2">
                                                            <p className="text-white text-[1.5vw]">{item.title}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                            ))}
                                            
                                           
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}

                                {active === "gallery" && (
                                    <div className="w-full h-full">
                                        <Swiper
                                            navigation={{
                                                nextEl: `.btn-next-img`,
                                                prevEl: `.btn-prev-img`,
                                            }}
                                            modules={[Navigation]}
                                            spaceBetween={50}
                                            slidesPerView={1}
                                            speed={1000}
                                            className="mySwiper h-full! rounded-[1vw]"
                                        >
                                            {galeriData.map((item, index) => (
                                                <SwiperSlide key={index}>
                                                <div className="w-full h-full! bg-white relative overflow-hidden rounded-[1vw]">
                                                    <Image src={getValidImageUrlV2(item.image) ?? "https://images.unsplash.com/photo-1529316275402-0462fcc4abd6?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="Images" fill className="object-cover object-center z-1" />
                                                </div>
                                            </SwiperSlide>
                                            ))}
                                        </Swiper>
                                        <div className="absolute bottom-[8%] right-[4%] z-30 flex justify-end gap-[1vw]">
                                            <button className="btn-prev-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="w-[2vw] h-[2vw]"
                                                    viewBox="0 0 256 256"
                                                >
                                                    <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
                                                </svg>
                                            </button>
                                            <button className="btn-next-img border-[.15vw] border-white p-[.8vw] fill-white rounded-[.5vw] transition-all duration-300 hover:bg-white hover:fill-black [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none">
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
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}