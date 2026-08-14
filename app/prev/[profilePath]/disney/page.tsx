import Image from "next/image";
export default function Disney() {
    return (
        <>
            <section className="aspect-video w-full bg-gray-600 relative">
                {/* background  */}
                <div className="w-full h-full bg-[#252525] relative z-1">
                    <Image src="https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Hero" fill className="object-cover" />
                </div>
                <div className="w-full h-full bg-[#252525]/70 absolute z-2 top-0 left-0 flex items-center">
                    <div className="w-full h-[80%] px-[5vw] flex items-center">
                        <div className="flex w-full justify-center">
                            <div className="">
                                <div className="text-white">
                                    <p className="font-primary text-[3vw] mb-5 uppercase">Disney + Hotstar</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}