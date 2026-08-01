"use client"
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { useDpadNavigation } from "@/providers/DpadNavigationProvider";

export default function RoomServiceComponent() {
    const [space, setSpace] = useState(0);

    // Integrasi D-pad zone global
    const { activeZone, setZone } = useDpadNavigation();
    const [sliderFocus, setSliderFocus] = useState<"prev" | "next">("prev");
    const prevBtnRef = useRef<HTMLButtonElement>(null);
    const nextBtnRef = useRef<HTMLButtonElement>(null);
    const swiperRef = useRef<SwiperType | null>(null);

    // Begitu zone global masuk "content", fokuskan panah "prev" dulu
    // (posisinya paling kiri / pertama).
    useEffect(() => {
        if (activeZone !== "content") return;
        setSliderFocus("prev");
        const t = setTimeout(() => prevBtnRef.current?.focus(), 50);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeZone]);

    // Handler keyboard halaman room-service. Hanya aktif saat zone global "content".
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (activeZone !== "content") return;

            if (e.key === "ArrowRight") {
                e.preventDefault();
                if (sliderFocus === "prev") {
                    setSliderFocus("next");
                    nextBtnRef.current?.focus();
                }
                return;
            }

            if (e.key === "ArrowLeft") {
                e.preventDefault();
                if (sliderFocus === "next") {
                    setSliderFocus("prev");
                    prevBtnRef.current?.focus();
                }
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

            if (e.key === "Enter" || e.key === "NumpadEnter" || e.key === "OK" || e.keyCode === 13) {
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
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [activeZone, sliderFocus, setZone]);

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
                    <Image src="https://images.unsplash.com/photo-1621293954908-907159247fc8?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Hero" fill className="object-cover" />
                </div>
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 px-[5vw]">
                    <div className="relative top-0 left-0 w-full h-[60%] mt-[11vw]">
                        <div className="w-full h-full flex justify-between gap-[2vw]">
                            <div className="w-[25%] h-full bg-white p-[2vw] flex flex-col justify-between rounded-[1vw]">
                                <div>
                                    <p className="font-primary text-[#252525] uppercase text-[1.5vw] mb-[1vw]">Room Service</p>
                                    <p className="font-primary text-[#252525] font-light text-[1.2vw] leading-[120%]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis incidunt accusantium, nesciunt fugiat quas ex, voluptas minus maxime itaque debitis omnis sint tempore sequi porro aperiam soluta explicabo voluptatem.</p>
                                </div>
                                <div>
                                    <div className="relative aspect-square w-[7vw] overflow-hidden mb-[.5vw] border-[.1vw] border-[#252525]">
                                        <Image src="/images/qrcode-sample.png" alt="qrcode" fill className="object-cover" />
                                    </div>
                                    <p className="font-primary text-[#252525] text-[1vw] leading-[100%]">Scan QR Code<br />to open apps</p>
                                </div>
                            </div>
                            <div className="w-[75%] h-full relative">
                                <Swiper
                                    onSwiper={(swiper) => { swiperRef.current = swiper; }}
                                    navigation={{
                                        nextEl: `.btn-next-img`,
                                        prevEl: `.btn-prev-img`,
                                    }}
                                    modules={[Navigation]}
                                    slidesPerView={1}
                                    spaceBetween={space}
                                    speed={1000}
                                    className="mySwiper h-full!"
                                >
                                    <SwiperSlide>
                                        <div className="w-full max-h-[80%] overflow-scroll relative bg-white py-[1vw] px-[2vw] font-primary rounded-[1vw]">
                                            <div className="py-[1vw] border-b-[.2vw] border-[#252525]/20 flex justify-between items-center">
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Start</p>
                                                    <p className="text-[1vw]">May 25, 2026, 13:35</p>
                                                </div>
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Close</p>
                                                    <p className="text-[1vw]">On Process...</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-[2vw] py-[1vw]">
                                                <div className="w-[calc(100%/2)] h-full py-[1vw]">
                                                    <div>
                                                        <div className="text-[#0067E7] fill-[#0067E7] border-[.05vw] border-[#0067E7] rounded-[.2vw] inline-flex items-center gap-[.5vw] uppercase bg-[#0067E7]/20 px-[1.8vw] py-[.5vw] text-[1vw]">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.85,15.85,0,0,0,9.24,14.5A16.13,16.13,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216ZM88,112a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm0,32a8,8,0,0,1,8-8h64a8,8,0,1,1,0,16H96A8,8,0,0,1,88,144Z"></path></svg>
                                                            <p>Request</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-[#0067E7] pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt tenetur, quis pariatur qui quasi accusamus laborum facilis mollitia minus excepturi!</p>
                                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius, enim?</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-[calc(100%/2)] h-full py-[1vw]">
                                                    <div className="">
                                                        <div className="flex gap-[1vw] items-end">
                                                            <div className="text-[#fab005] fill-[#fab005] uppercase bg-[#fab005]/20 border-[.05vw] border-[#fab005] rounded-[.2vw] inline-flex items-center gap-[.5vw] px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M201.89,54.66A103.43,103.43,0,0,0,128.79,24H128A104,104,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z"></path></svg>
                                                                <p>Response</p>
                                                            </div>
                                                            <p className="text-[#252525] text-[.8vw]">May 25, 2026, 13:37</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-[#ffba4d] pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt tenetur. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt tenetur.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col">

                                                <div className="py-[1vw]">
                                                    <div>
                                                        <div className="flex gap-[1vw] items-end">
                                                            <div className="text-green-500 fill-green-500 uppercase bg-green-500/20 inline-flex items-center gap-[.5vw] px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
                                                                <p>Closed</p>
                                                            </div>
                                                            <p className="text-[#252525] text-[.8vw]">May 25, 2026, 13:40</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-green-500 pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia, quam quo at repellendus similique nisi dolorum ipsum ut sed consequuntur!</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="w-full max-h-[80%] overflow-scroll relative bg-white py-[1vw] px-[2vw] font-primary rounded-[1vw]">
                                            <div className="py-[1vw] border-b-[.2vw] border-[#252525]/20 flex justify-between items-center">
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Start</p>
                                                    <p className="text-[1vw]">May 25, 2026, 13:35</p>
                                                </div>
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Close</p>
                                                    <p className="text-[1vw]">May 25, 2026, 13:40</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-[2vw] py-[1vw]">
                                                <div className="w-[calc(100%/2)] h-full py-[1vw]">
                                                    <div>
                                                        <div className="text-[#0067E7] fill-[#0067E7] border-[.05vw] border-[#0067E7] rounded-[.2vw] inline-flex items-center gap-[.5vw] uppercase bg-[#0067E7]/20 px-[1.8vw] py-[.5vw] text-[1vw]">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.85,15.85,0,0,0,9.24,14.5A16.13,16.13,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216ZM88,112a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm0,32a8,8,0,0,1,8-8h64a8,8,0,1,1,0,16H96A8,8,0,0,1,88,144Z"></path></svg>
                                                            <p>Request</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-[#0067E7] pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae deserunt laudantium cum, ad doloribus molestiae maiores qui, provident illum voluptatum voluptas architecto ipsam expedita saepe, eum doloremque omnis? Facilis nam ipsam ea sint architecto officia officiis porro corporis quaerat blanditiis eum quibusdam assumenda, vitae nihil dolores reiciendis, vero fuga maiores ut ipsa fugit quam voluptatum. Amet, tempore veritatis dolore aperiam reiciendis nemo deserunt placeat adipisci aliquam soluta optio. Vitae similique explicabo sapiente consectetur.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-[calc(100%/2)] h-full py-[1vw]">
                                                    <div className="">
                                                        <div className="flex gap-[1vw] items-end">
                                                            <div className="text-green-500 fill-green-500 border-[.05vw] border-green-500 rounded-[.2vw] uppercase bg-green-500/20 inline-flex items-center gap-[.5vw] px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
                                                                <p>Closed</p>
                                                            </div>
                                                            <p className="text-[#252525] text-[.8vw]">May 25, 2026, 13:37</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-green-500 pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt tenetur. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt tenetur.</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="w-full max-h-[80%] overflow-y-scroll relative bg-white p-[1vw] font-primary rounded-[1vw]">
                                            <div className="p-[1vw] border-b-[.2vw] border-[#252525]/20 flex justify-between items-center">
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Start</p>
                                                    <p className="text-[1vw]">May 25, 2026, 13:35</p>
                                                </div>
                                                <div className="flex text-[1vw] gap-[.8vw] items-end">
                                                    <p className="font-bold uppercase text-[1.1vw]">Request Close</p>
                                                    <p className="text-[1vw]">May 25, 2026, 13:40</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col">
                                                <div className="flex gap-[2vw] border-b-[.2vw] border-[#252525]/20">
                                                    <div className="w-[calc(100%/2)] py-[1vw]">
                                                        <div>
                                                            <div className="text-[#586ce7] fill-[#586ce7] inline-flex items-center gap-[.5vw] uppercase bg-[#586ce7]/20 px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M216,48H40A16,16,0,0,0,24,64V224a15.85,15.85,0,0,0,9.24,14.5A16.13,16.13,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216ZM88,112a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm0,32a8,8,0,0,1,8-8h64a8,8,0,1,1,0,16H96A8,8,0,0,1,88,144Z"></path></svg>
                                                                <p>Request</p>
                                                            </div>
                                                            <div className="mt-[1vw] border-l-[.2vw] border-[#586ce7] pl-[1vw] text-[1vw]">
                                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam dolor, voluptatem, commodi odio repudiandae labore, autem magnam hic itaque expedita officia delectus ratione earum dignissimos. Ipsum repellat a earum veritatis aliquam exercitationem non excepturi obcaecati illum. Sint explicabo nam.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="w-[calc(100%/2)] py-[1vw]">
                                                        <div>
                                                            <div className="flex gap-[1vw] items-end">
                                                                <div className="text-[#ffba4d] fill-[#ffba4d] uppercase bg-[#ffba4d]/20 inline-flex items-center gap-[.5vw] px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M201.89,54.66A103.43,103.43,0,0,0,128.79,24H128A104,104,0,0,0,24,128v56a24,24,0,0,0,24,24H64a24,24,0,0,0,24-24V144a24,24,0,0,0-24-24H40.36A88.12,88.12,0,0,1,190.54,65.93,87.39,87.39,0,0,1,215.65,120H192a24,24,0,0,0-24,24v40a24,24,0,0,0,24,24h24a24,24,0,0,1-24,24H136a8,8,0,0,0,0,16h56a40,40,0,0,0,40-40V128A103.41,103.41,0,0,0,201.89,54.66ZM64,136a8,8,0,0,1,8,8v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V136Zm128,56a8,8,0,0,1-8-8V144a8,8,0,0,1,8-8h24v56Z"></path></svg>
                                                                    <p>Response</p>
                                                                </div>
                                                                <p className="text-[#252525] text-[.8vw]">May 25, 2026, 13:37</p>
                                                            </div>
                                                            <div className="mt-[1vw] border-l-[.2vw] border-[#ffba4d] pl-[1vw] text-[1vw]">
                                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium ipsum odit cum optio nobis quasi maxime nemo quibusdam cumque quisquam voluptates non, ex ut velit, fugit omnis error, eum numquam unde similique?</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="py-[1vw]">
                                                    <div>
                                                        <div className="flex gap-[1vw] items-end">
                                                            <div className="text-green-500 fill-green-500 uppercase bg-green-500/20 inline-flex items-center gap-[.5vw] px-[1.8vw] py-[.5vw] text-[1vw]">
                                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-[1.5vw] h-[1.5vw]" viewBox="0 0 256 256"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"></path></svg>
                                                                <p>Closed</p>
                                                            </div>
                                                            <p className="text-[#252525] text-[.8vw]">May 25, 2026, 13:40</p>
                                                        </div>
                                                        <div className="mt-[1vw] border-l-[.2vw] border-green-500 pl-[1vw] text-[1vw]">
                                                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam nihil porro obcaecati provident, at ab, unde iure nemo odio, error dolores nulla totam quasi aspernatur. Totam delectus veniam harum aut voluptas. Nesciunt praesentium, iusto voluptatum quia est placeat cumque nam?</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                                <div className="absolute bottom-0 left-0 z-40 flex justify-end gap-[.5vw]">
                                    <button
                                        ref={prevBtnRef}
                                        tabIndex={-1}
                                        onClick={() => {
                                            if (swiperRef.current && !swiperRef.current.isBeginning) {
                                                swiperRef.current.slidePrev();
                                            }
                                        }}
                                        className={`
                                            btn-prev-img border-[.15vw] p-[.8vw] fill-black bg-white rounded-[.5vw]
                                            transition-all duration-300 hover:bg-white hover:fill-black outline-none
                                            [&.swiper-button-disabled]:opacity-30 [&.swiper-button-disabled]:pointer-events-none
                                            ${activeZone === "content" && sliderFocus === "prev" ? "ring-[.25vw] ring-yellow-400" : ""}
                                        `}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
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
                                            ${activeZone === "content" && sliderFocus === "next" ? "ring-[.25vw] ring-yellow-400" : ""}
                                        `}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-[2vw] h-[2vw]" viewBox="0 0 256 256">
                                            <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}