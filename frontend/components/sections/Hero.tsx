"use client";

import { useRef } from "react";
import ArrowIcon from "@/public/assets/arrow-right.svg";
import cogImage from "@/public/assets/cog.png";
import Image from "next/image";
import CylinderImage from "@/public/assets/cylinder.png";
import NoodleImage from "@/public/assets/noodle.png";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const Hero = () => {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start end', 'end start'] 
    })
    const translateY = useTransform(scrollYProgress, [0,1], [150, -150])

    // useMotionValueEvent(scrollYProgress, 'change', (latestValue) => console.log(latestValue))

    // start and end cuman di sini doang alias endnya adalah backgground biru yaitu 1
    return (
        <section
            ref={heroRef}
            className="pt-8 pb-20 md:pt-5 md:pb-10
            bg-[radial-gradient(ellipse_180%_120%_at_bottom_left,#183EC2_0%,#183EC2_10%,#A5B4FC_45%,#EAEEFE_65%,#ffffff_85%)] overflow-y-visible overflow-x-clip"
        >
            <div className="container">
                <div className="flex flex-wrap mx-auto px-12">
                    {/* ini containernya gua tambahin manual biar apa? kalo di screen gua masih kurang buat pengatyurannya  */}
                    <div className="md:flex items-center">
                        <div className="md:basis-1/2">
                        {/* harusnya pake w-[478px] cuman jelek kepotong */}
                            {/* <div className="text-sm inline-flex border border-[#222]/10 px-3 py-1 rounded-lg tracking-tight"> */}
                            <div className="tag">
                                Version 2.0 is here
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-black to-[#001E80] text-transparent bg-clip-text mt-6">
                                Pathway to productivity
                            </h1>
                            <p className="text-xl text-[#010D3E] tracking-tight mt-6">
                                Celebrate the joy of accomplishment with an app
                                designed to track your progress, motivate your
                                efforts, and celebrate your successes.
                            </p>
                            <div className="flex gap-1 items-center mt-[30px]">
                                <button className="btn btn-primary">
                                    Get for free
                                </button>
                                <button className="btn btn-text gap-1">
                                    <span>Learn more</span>
                                    <ArrowIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                        <div className="mt-20 md:mt-0 md:h-[638px] md:flex-1 relative">
                            <motion.img
                                src={cogImage.src}
                                alt="cog image"
                                className="md:absolute h-full md:w-auto md:max-w-none md:left-6 lg:left-0"
                                animate={{
                                    translateY: [-30, 30],
                                }}
                                transition={{
                                    repeat: Infinity,
                                    repeatType: "mirror",
                                    duration: 3,
                                    ease: "easeInOut"
                                }}
                            />
                            {/* kita mau pake motion untuk -translate-y-[30px] balik ke translate-y-[30px] bolak balik */}
                            <motion.img
                                src={CylinderImage.src}
                                width={220}
                                height={220}
                                alt="Cylinder image"
                                className="hidden md:block -top-8 -left-32 md:absolute"
                                style={{
                                    translateY: translateY
                                }}
                            />
                            <motion.img
                                src={NoodleImage.src}
                                width={220}
                                alt="Noodle image"
                                className="hidden lg:block absolute top-[524px] left-[448px] z-50"
                                style={{
                                    rotate: 30,
                                    translateY: translateY
                                }}
                            />
                            {/* rotate-[30deg] */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
