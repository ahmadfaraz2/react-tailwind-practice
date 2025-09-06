import React from "react"
import { ReactTyped } from "react-typed";


const Hero = () => {
    return (
        <>
            <div className="text-white">
                <div className="flex flex-col justify-center items-center mx-auto mt-[-96px] w-full max-w-[800px] h-screen text-center">
                    <p className="p-2 font-bold text-[#00df9a]">GROWING WITH DATA ANALYTICS</p>
                    <h1 className="md:py-6 font-bold text-4xl sm:text-6xl md:text-7xl">Grow with data</h1>
                    <div className="flex justify-center items-center">
                        <p className="py-4 font-bold text-xl sm:text-4xl md:text-5xl">Fast, flexible financing for</p>
                        <ReactTyped 
                            className="pl-2 font-bold text-xl sm:text-4xl md:text-5xl"
                            strings={['BTB', 'BTC', 'SAAS']}
                            typeSpeed={120} 
                            backSpeed={140}
                            loop
                        />
                    </div>
                    <p className="font-bold text-gray-500 text-xl md:text-2xl">Monitor you data analytics to increase revenue for BTB, BTC & SAAS platforms.</p>
                    <button className="bg-[#00df9a] my-6 mt-4 px-8 py-2 rounded-md text-black">Get Started</button>
                </div>
            </div>
        </>
    )
}


export default Hero;