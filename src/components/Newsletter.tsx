
'use client'

import React, {useState, useCallback, FormEvent} from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Image from 'next/image'; 
import { SwiperSlide, Swiper } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import btlogo from '../assets/images/bitcoin-logo.png'
import coinlogo from '../assets/images/coin-logo.png'
import coinlogo2 from '../assets/images/coin-logo2.png'
import coinlogo3 from '../assets/images/coin-logo3.png'
import solana from '../assets/images/solana-sol-logo.png'
import 'swiper/css';


const NewsletterSection = () => {
    const [email, setEmail] = useState<string>("");

const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const {value} = e.target;
    setEmail(value)
}, [])

    const handleEmailSubmission = useCallback(async (e: FormEvent) => {
        e.preventDefault()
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
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                })
            }

            const data = await res.json();
            toast.success(data.message, {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            })
        } catch (err) {
            if(err instanceof Error) {
                console.error('Error submitting email:', err.message);
                toast.error(err.message, {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                })
            }
        }
    }, [email])

    const keyDown = useCallback((e: KeyboardEvent) => {
        if(e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleEmailSubmission(e as unknown as FormEvent)
        }
    }, [handleEmailSubmission])
  return (
    <section className="w-full py-16 bg-linear-to-r from-[#2c24b3] to-[#20c4a6] relative overflow-hidden">
        <ToastContainer/>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
              Subscribe to our Newsletter
            </h2>
            <p className="text-white/90 text-base md:text-lg font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
              Sign up for our weekly industry updates, insider perspectives and in-depth market analysis.
            </p>
          </div>

          {/* Email Input Form */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <form className="relative w-full max-w-lg flex items-center" onSubmit={handleEmailSubmission}>
              <input
                type="email"
                placeholder="Enter your email"
                name='email'
                id='email'
                onChange={handleChange}
                value={email}
                autoComplete='true'
                className="w-full py-4 pl-6 pr-36 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
              <input
                type="submit"
                value="Subscribe"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-white text-[#2c24b3] hover:bg-gray-100 font-medium rounded-full px-6 py-2 transition-colors shadow-sm cursor-pointer"
              />
            </form>
          </div>

        </div>

        {/* Crypto Icons Row */}
        <div className="mt-16 flex flex-wrap justify-center lg:justify-between items-center gap-8">
        <div className="w-full mt-12">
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
                                <div className="">
                                    <Image
                                        src={coinlogo3}
                                        alt="Bitcoin Image"
                                        width={400}
                                        height={400}
                                        className="object-contain h-16 w-auto"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="flex justify-center items-center">
                                <div className="">
                                    <Image
                                        src={coinlogo2}
                                        alt="Bitcoin Image"
                                        width={300}
                                        height={300}
                                        className="object-contain h-16 w-auto"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="flex justify-center items-center">
                                <div className="">
                                    <Image
                                        src={coinlogo}
                                        alt="Bitcoin Image"
                                        width={400}
                                        height={400}
                                        className="object-contain h-16 w-auto"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="flex justify-center items-center">
                                <div className="">
                                    <Image
                                        src={btlogo}
                                        alt="Bitcoin Image"
                                        width={400}
                                        height={400}
                                        className="object-contain h-16 w-auto"
                                    />
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className="flex justify-center items-center">
                                <div className="">
                                    <Image
                                        src={solana}
                                        alt="Bitcoin Image"
                                        width={400}
                                        height={400}
                                        className="object-contain h-16 w-auto"
                                    />
                                </div>
                            </SwiperSlide>
                    </Swiper>
                </div>
        </div>

      </div>
    </section>
  );
};

export default NewsletterSection;