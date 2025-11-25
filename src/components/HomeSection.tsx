'use client'
import React, {useState, useCallback, KeyboardEvent, FormEvent} from "react"
import { ToastContainer, toast } from "react-toastify";
import character from '../assets/images/character-hero.png'
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules'; 
import bg from '../assets/images/hero-sect-logo.png'
import btlogo from '../assets/images/bitcoin-logo.png'
import coinlogo from '../assets/images/coin-logo.png'
import coinlogo2 from '../assets/images/coin-logo2.png'
import coinlogo3 from '../assets/images/coin-logo3.png'
import solana from '../assets/images/solana-sol-logo.png'


import 'swiper/css';
import 'swiper/css/autoplay'; 

const HomeSection = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const {value} = e.target;
        setEmail(value)
    }, [])

    const handleEmailSubmission = useCallback(async (e: FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({email}),
            })

            if(!res.ok) {
                toast.error('Failed to submit email. Please try again.', {
                    position: "top-right",
                    autoClose: 5000,
                    theme: "dark",
                })
            }

            const data = await res.json();
            toast.success(data.message, {
                position: "top-right",
                autoClose: 5000,
                theme: "dark",
            })
        } catch (err) {
            if(err instanceof Error) {
                console.error('Error submitting email:', err.message);
                toast.error(err.message, {
                    position: "top-right",
                    autoClose: 5000,
                    theme: "dark",
                })
            }
        } finally {
            setLoading(false)
            setEmail("")
        }
    }, [email])

    const keyDown = useCallback((e: KeyboardEvent) => {
        if(e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleEmailSubmission(e as unknown as FormEvent)
        }
    }, [handleEmailSubmission])

    return(
        <section className="w-full min-h-screen relative flex flex-col justify-center">
            <ToastContainer />

            <div className="absolute inset-0 z-0 w-full">
                <Image
                src={bg}
                alt="Background Image"
                fill
                className="object-cover object-center"
                
                />
            </div>

            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
                    
                    {/* Left Content Side */}
                    <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
                        <h1 className="text-blue-600 text-5xl md:text-[70px] md:leading-[84px] font-bold">
                            𝗣𝗿𝗼𝗴𝗿𝗮𝗺𝗺𝗮𝘁𝗶𝗰
                        </h1>

                        <h1 className="text-blue-600 text-5xl md:text-[70px] md:leading-[84px] font-bold">
                            R𝗲𝗰𝗼𝘃𝗲𝗿𝘆
                        </h1>

                        <p className="text-white text-lg md:text-[22px] font-medium leading-relaxed mt-6 max-w-lg">
                            Recovering Lost Cryptocurrencies made easy.
                        </p>

                        <div className="mt-10 w-full max-w-md">
                            <form onSubmit={handleEmailSubmission} className="flex flex-col gap-4">
                                <input 
                                    id="email" 
                                    name="email" 
                                    type="email" 
                                    autoComplete="email" 
                                    value={email} 
                                    onChange={handleChange} 
                                    onKeyDown={keyDown} 
                                    className="p-4 text-gray-800 bg-white rounded-full w-full focus:outline-none focus:ring-2 focus:ring-[#16d0c5]" 
                                    placeholder="Enter your email" 
                                />
                                <button 
                                    type="submit"
                                    className="cursor-pointer text-white bg-gradient-to-t from-sky-500 to-indigo-500 w-full rounded-full p-4 font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                                    disabled={loading}
                                >
                                    {loading ? 'Submitting...' : 'Get started'}
                                </button>
                            </form>
                        </div>

                        <div className="w-full mt-12 min-w-0">
                            <Swiper
                                modules={[Autoplay]}
                                spaceBetween={20}
                                slidesPerView={3}
                                centeredSlides={true}
                                loop={true}
                                autoplay={{
                                    delay: 2500,
                                    disableOnInteraction: false,
                                }}
                                className="w-full max-w-[500px]"
                            >
                                <SwiperSlide className="flex justify-center items-center">
                                    <div className="rounded-xl">
                                        <Image src={btlogo} alt="Bitcoin" width={100} height={100} className="object-contain h-16 w-auto" />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="flex justify-center items-center">
                                    <div className="rounded-xl">
                                        <Image src={coinlogo3} alt="Ripple" width={100} height={100} className="object-contain h-16 w-auto" />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="flex justify-center items-center">
                                    <div className="rounded-xl">
                                        <Image src={coinlogo2} alt="Ethereum" width={100} height={100} className="object-contain h-16 w-auto" />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="flex justify-center items-center">
                                    <div className="rounded-xl">
                                        <Image src={coinlogo} alt="BNB" width={100} height={100} className="object-contain h-16 w-auto" />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide className="flex justify-center items-center">
                                    <div className="rounded-xl">
                                        <Image src={solana} alt="Solana" width={100} height={100} className="object-contain h-16 w-auto" />
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>

                    {/* Right Image Side */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <Image
                            src={character}
                            alt="Character Image"
                            width={800}
                            height={800}
                            className="w-full max-w-[500px] lg:max-w-[600px] object-contain drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    )
};

export default HomeSection;