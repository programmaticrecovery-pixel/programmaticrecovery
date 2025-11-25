'use client'
import React from 'react';
import Image from 'next/image'; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules'; 
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';

const avatar1 = 'https://www.louismaynardsecurities.com/img/review/3.jpg'; 
const avatar2 = 'https://www.louismaynardsecurities.com/img/review/2.jpg';
const avatar3 = 'https://www.louismaynardsecurities.com/img/review/1.jpg';

const testimonials = [
  {
    id: 1,
    name: "Katy Abrams",
    title: "Recovered Client",
    image: avatar1, 
    quote: "Their team is professional and efficient. They recovered my mistakenly transferred funds quickly and without any hassle."
  },
  {
    id: 2,
    name: "John MCNeil",
    title: "Satisfied User",
    image: avatar2, 
    quote: "I thought my crypto was gone forever, but Programmatic Recovery saved the day! Excellent communication throughout the process."
  },
  {
    id: 3,
    name: "Jane Smith",
    title: "Happy Customer",
    image: avatar3, 
    quote: "A truly remarkable service. They handled everything with expertise and delivered on their promise. Highly recommended!"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white flex justify-center overflow-hidden w-full">
      <div className="max-w-7xl w-full">
       
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          
          <div className="absolute -top-6 left-4 md:-top-10 md:left-10 lg:top-0 lg:-left-12 text-6xl md:text-8xl font-serif font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-teal-400 opacity-70 rotate-[-10deg] z-0 pointer-events-none select-none">
            &ldquo;
          </div>

        
          <div className="w-full lg:w-3/4 relative z-10 min-w-0">
            <Swiper
              modules={[Navigation, Autoplay, EffectFade]} 
              spaceBetween={30}
              slidesPerView={1} 
              effect="fade" 
              fadeEffect={{ crossFade: true }}
              navigation={{
                nextEl: '.swiper-button-next-custom', 
                prevEl: '.swiper-button-prev-custom', 
              }}
              autoplay={{
                delay: 5000, 
                disableOnInteraction: false, 
              }}
              loop={true} 
              className="w-full p-4 md:p-8" 
              autoHeight={true}
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <div className="flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left gap-8">
                    
                    {/* Avatars */}
                    <div className="flex flex-col items-center lg:items-start shrink-0">
                      {/* Current User Avatar */}
                      <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg bg-gray-100 mb-4 flex items-center justify-center overflow-hidden">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={128}
                          height={128}
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 ring-4 ring-blue-200/50 rounded-full animate-pulse"></div>
                      </div>
                      
                      {/* Other Avatars */}
                      <div className="hidden md:flex absolute lg:static justify-center mt-4">
                         <div className="w-16 h-16 rounded-full border-2 border-white shadow-md bg-gray-200 -ml-4 flex items-center justify-center overflow-hidden z-10 opacity-60">
                            <Image src={avatar2} alt="Other User 1" width={64} height={64} className="object-cover w-full h-full" />
                         </div>
                         <div className="w-16 h-16 rounded-full border-2 border-white shadow-md bg-gray-200 -ml-4 flex items-center justify-center overflow-hidden opacity-40">
                            <Image src={avatar3} alt="Other User 2" width={64} height={64} className="object-cover w-full h-full" />
                         </div>
                      </div>

                      <p className="text-xl font-semibold text-gray-800 mt-4">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.title}</p>
                    </div>

          
                    <div className="flex flex-col justify-center items-center lg:items-start text-gray-700 italic leading-relaxed min-h-[150px] break-words w-full">
                      <p className="text-lg md:text-xl max-w-2xl">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="relative flex justify-center gap-4 mt-6 z-20 
                          lg:absolute lg:mt-0 lg:flex-row lg:top-1/2 lg:left-0 lg:-translate-x-full lg:-translate-y-1/2 lg:pr-8">
            <button className="swiper-button-prev-custom w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-500 hover:text-white transition-all shadow-md cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button className="swiper-button-next-custom w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-500 hover:text-white transition-all shadow-md cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default React.memo(TestimonialsSection);