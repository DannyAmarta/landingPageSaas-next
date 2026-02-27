import React from "react";
import ProductImage from "@/public/assets/product-image.png";
import Image from "next/image";
import PyramidImage from "@/public/assets/pyramid.png";
import TubeImage from "@/public/assets/tube.png";

const ProductShowcase = () => {
    return (
        <section className="bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] py-24">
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
                    <Image
                        src={PyramidImage}
                        alt="Pyramid Image"
                        className="hidden md:block absolute -right-36 -top-32"
                        height={262}
                        width={262}
                    />
                    <Image
                        src={TubeImage}
                        alt="Tube Image"
                        height={248}
                        className="hidden md:block absolute bottom-24 -left-36"
                    />
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
