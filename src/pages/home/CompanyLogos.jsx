import React from 'react'
import HeadingSection from '../../components/HeadingSection'
import { FaApple, FaGoogle, FaAmazon, FaMicrosoft, FaFacebook } from "react-icons/fa";

const CompanyLogos = () => {
    const logos = [
        { icon: FaApple, name: "Apple" },
        { icon: FaGoogle, name: "Google" },
        { icon: FaAmazon, name: "Amazon" },
        { icon: FaMicrosoft, name: "Microsoft" },
        { icon: FaFacebook, name: "Facebook" }
    ]
    return (
        <div className='bg-gray-200'>
            <div className='max-w-screen-2xl container mx-auto py-20 px-5'>
                <HeadingSection
                    heading="Our Trusted Partners"
                    subheading="Companies We've Worked With"
                    description="We’ve partnered with some of the most innovative and leading companies to bring the best solutions to you."
                />
                <div className='relative overflow-hidden border-y-[1px] p-8'>
                    <div className='flex items-center justify-around md:space-x-12 space-x-8 animate-scroll'>
                        {
                            logos.map((logos, index) => (
                                <div key={index} className='flex justify-center items-center bg-white hover:shadow-xl shadow-blue-400 rounded-full p-6 w-28 h-28 hover:scale-110 transition-transform'>
                                    <logos.icon className='text-blue-600 text-4xl' title={logos.name}/>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CompanyLogos
