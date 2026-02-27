import React from 'react'
import ArrowRight from "@/public/assets/arrow-right.svg"
import StarImage from "@/public/assets/star.png"
import SpringImage from "@/public/assets/spring.png"
import Image from 'next/image'

const CallToAction = () => {
  return (
    <section className='bg-gradient-to-b from-white to-[#D2DCFF] py-30'>
        {/* ini aslinya py cuman 24 tapi karena kurang alias ga sampe bawah gw tambahin */}
        <div className='container container-custom'>
            <div className='section-heading relative'>
                <h2 className='section-title'>Sign up for free today</h2>
                <p className='section-description mt-5'>
                    Celebrate the joy of accomplishment with an app designed to track your progress and motivate your efforts.
                </p>
                <Image src={StarImage} alt='Star Image' width={360} className='absolute -left-[350px] -top-[137px]'/>
                <Image src={SpringImage} alt='Spring Image' width={360} className='absolute -right-[331px] -top-[19px]'/>
            </div>
            <div className='flex gap-2 mt-10 justify-center'>
                <button className='btn btn-primary'>Get for free</button>
                <button className='btn btn-text flex items-center gap-1'>
                    <span>Learn more</span>
                    <ArrowRight className="h-5 w-5"/>    
                </button>
            </div>
        </div>
    </section>
  )
}

export default CallToAction