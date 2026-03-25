"use client";
import ProductImage from "@/public/assets/product-image.png";
import Image from "next/image";
import PyramidImage from "@/public/assets/pyramid.png";
import TubeImage from "@/public/assets/tube.png";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
const ProductShowcase = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress} = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start']
    })
    const translateY = useTransform(scrollYProgress, [0,1], [150, -150])
    return (
        <section ref={sectionRef} className="bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] py-24 overflow-hidden">
            <div className="container container-custom">
                <div className="section-heading">
                    <div className="flex justify-center">
                        <div className="tag">Boost your productivity</div>
                    </div>
                    <h2 className="mt-5 section-title">
                        A more effective way to track progress
                    </h2>
                    <p className="section-description mt-5">
                        Effortlessly turn your ideas into a fully functional,
                        responsive, SaaS website in just minutes with this
                        template.
                    </p>
                </div>
                <div className="relative">
                    <Image
                        src={ProductImage}
                        alt="Product Image"
                        className="mt-10"
                    />
                    <motion.img
                        src={PyramidImage.src}
                        alt="Pyramid Image"
                        className="hidden md:block absolute -right-36 -top-32"
                        height={262}
                        width={262}
                        style={{
                            translateY
                        }}
                    />
                    {/* di js bisa kalo namanya sama kayak nest */}
                    <motion.img
                        src={TubeImage.src}
                        alt="Tube Image"
                        height={248}
                        className="hidden md:block absolute bottom-24 -left-36"
                        style={{
                            translateY
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
