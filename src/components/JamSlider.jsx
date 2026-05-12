import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Controller, Keyboard } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { sliderData } from '../data';

import 'swiper/css';

export default function JamSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const currentData = sliderData[activeSlide];

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        swiperInstance?.slideNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        swiperInstance?.slidePrev();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [swiperInstance]);

  const textVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.7, 
        ease: [0.25, 0.46, 0.45, 0.94]
      } 
    },
    exit: { 
      opacity: 0, 
      y: -30, 
      scale: 0.95,
      transition: { duration: 0.4 } 
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, x: -60, rotateX: -15 },
    visible: { 
      opacity: 1, 
      x: 0, 
      rotateX: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.34, 1.56, 0.64, 1],
        delay: 0.1
      } 
    },
    exit: { 
      opacity: 0, 
      x: 60, 
      rotateX: 15,
      transition: { duration: 0.4 } 
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* Background Videos with Parallax Effect */}
      <div className="absolute inset-0 w-full h-full z-0 bg-[#1a1a1a]">
        {sliderData.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ scale: 1.1 }}
            animate={activeSlide === index ? { 
              scale: 1,
              opacity: 1,
              transition: { duration: 1.5, ease: "easeOut" }
            } : { 
              scale: 1.1,
              opacity: 0,
              transition: { duration: 0.8 }
            }}
            className={`absolute inset-0 w-full h-full ${
              activeSlide === index ? 'z-10' : 'z-0'
            }`}
          >
            <video src={slide.video} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-80" />
          </motion.div>
        ))}
      </div>

      {/* Animated Background Text (Large Watermark) with Parallax */}
      <motion.div 
        key={`bg-text-${activeSlide}`}
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ 
          opacity: 0.03, 
          scale: 1, 
          rotate: 0,
          x: activeSlide * -50,
          transition: { duration: 1.2, ease: "easeOut" }
        }}
        exit={{ opacity: 0, scale: 1.2, rotate: 5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
      >
        <h1 className={`font-staatliches text-[35vw] uppercase ${currentData.textColor} whitespace-nowrap`}>
          {currentData.title.replace(' ', '')}
        </h1>
      </motion.div>

      {/* MAIN CONTENT AREA */}
      <div className="relative z-20 w-full h-full flex items-center">
        
        {/* LEFT CARD (Floating Paper Texture) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="jam-card relative ml-[30px] w-[46%] h-[92vh] rounded-[12px] bg-cover bg-center shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col justify-center px-[5vw] z-20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-shadow duration-500"
          style={{ backgroundImage: `url('/assets/bg-texture-main.jpg')` }}
        >
          {/* Progress Indicator - Dots (Inside card, left side) */}
          <div className="progress-dots absolute left-[20px] top-1/2 -translate-y-1/2 flex flex-col gap-4">
            {sliderData.map((slide, index) => (
              <motion.button
                key={slide.id}
                onClick={() => swiperInstance?.slideTo(index)}
                className="relative group"
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              >
                {/* Dot */}
                <motion.div
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeSlide === index 
                      ? 'bg-black scale-125' 
                      : 'bg-black/20 hover:bg-black/40'
                  }`}
                  animate={activeSlide === index ? {
                    boxShadow: "0 0 10px rgba(0,0,0,0.5)"
                  } : {}}
                />
                
                {/* Tooltip */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs font-staatliches whitespace-nowrap pointer-events-none"
                >
                  {slide.num}
                </motion.div>
              </motion.button>
            ))}
          </div>

          {/* Progress Counter - Inside card, bottom left */}
          <motion.div 
            className="absolute bottom-[60px] left-[20px] text-black/40 font-staatliches text-[16px] tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-[22px] text-black/60">{String(activeSlide + 1).padStart(2, '0')}</span>
            <span className="text-black/30 mx-1">/</span>
            <span className="text-black/40 text-[18px]">{String(sliderData.length).padStart(2, '0')}</span>
          </motion.div>
          
          {/* Logo Section with Hover Effect */}
          <motion.div 
            className="absolute top-[35px] left-[4vw] flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
             <motion.img 
               src={currentData.symbol} 
               alt="Symbol" 
               className="h-[50px] object-contain mix-blend-multiply"
               whileHover={{ rotate: [0, -10, 10, -10, 0] }}
               transition={{ duration: 0.5 }}
             />
             <motion.img 
               src={currentData.logo} 
               alt="Logo" 
               className="h-[35px] object-contain mix-blend-multiply"
             />
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentData.id}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mt-6"
            >
              {/* Number with Bounce */}
              <motion.div 
                variants={textVariants} 
                className="font-homemade text-[24px] text-[#422600] mb-1"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {currentData.num}
              </motion.div>
              
              {/* Title with 3D Effect */}
              <motion.h1 
                variants={titleVariants} 
                className={`jam-title font-staatliches text-[130px] uppercase leading-[0.85] tracking-tighter ${currentData.textColor}`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {currentData.title.split(' ').map((word, i) => (
                  <motion.span 
                    key={i} 
                    className="block"
                    whileHover={{ 
                      x: 10, 
                      textShadow: "4px 4px 8px rgba(0,0,0,0.3)",
                      transition: { duration: 0.3 }
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>
              
              {/* Description with Fade */}
              <motion.p 
                variants={textVariants} 
                className="jam-description font-serif text-[17px] text-[#1a1a1a] mt-6 leading-[1.4] max-w-[400px]"
              >
                {currentData.description}
              </motion.p>
              
              {/* Button with Advanced Hover */}
              <motion.button 
                variants={textVariants}
                onClick={() => {
                  alert(`You selected ${currentData.title}! 🎉\n\nThis delicious jam is now ready to spread the love!`);
                  console.log('Selected product:', currentData);
                }}
                whileHover={{ 
                  scale: 1.08,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  y: -3
                }}
                whileTap={{ scale: 0.95 }}
                className={`jam-button mt-8 px-8 py-3 font-staatliches text-[22px] text-[#f0ecdb] uppercase tracking-widest rounded shadow-md transition-all relative overflow-hidden ${currentData.buttonColor} cursor-pointer`}
              >
                <motion.span
                  className="relative z-10"
                  whileHover={{ letterSpacing: "0.2em" }}
                  transition={{ duration: 0.3 }}
                >
                  Spread the Love
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            </motion.div>
          </AnimatePresence>

          {/* Footer with Pulse */}
          <motion.div 
            className="absolute bottom-[35px] left-[4vw] text-black/20 font-serif text-[15px]"
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
          </motion.div>
        </motion.div>

        {/* JAR SECTION */}
        <div className="jam-jar-container absolute left-[38%] w-[55%] h-full flex items-center z-30 pointer-events-none">
          <Swiper
            modules={[Navigation, Controller, Keyboard]}
            speed={1000}
            loop={true}
            keyboard={{
              enabled: true,
              onlyInViewport: false,
            }}
            onSwiper={setSwiperInstance}
            onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
            className="w-full h-full !overflow-visible pointer-events-auto"
          >
            {sliderData.map((slide, index) => (
              <SwiperSlide key={slide.id} className="!flex items-center !overflow-visible">
                <div className="relative w-full h-full flex items-center">
                  
                  {/* Animated Shadow */}
                  <motion.div 
                    className="absolute w-[280px] h-[30px] bg-black/40 blur-2xl rounded-[100%] translate-y-[210px] translate-x-[80px]"
                    animate={activeSlide === index ? {
                      scale: [1, 1.1, 1],
                      opacity: [0.4, 0.5, 0.4]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  {/* Jar Image with 3D Rotation & Hover */}
                  <motion.img 
                    initial={{ scale: 0.6, opacity: 0, rotateY: -90, z: -200 }}
                    animate={activeSlide === index ? { 
                      scale: 1, 
                      opacity: 1, 
                      rotateY: 0,
                      z: 0,
                      transition: { 
                        duration: 1.2, 
                        ease: [0.34, 1.56, 0.64, 1]
                      }
                    } : { 
                      scale: 0.6, 
                      opacity: 0, 
                      rotateY: 90,
                      z: -200,
                      transition: { duration: 0.7 }
                    }}
                    whileHover={activeSlide === index ? {
                      scale: 1.05,
                      rotateY: 5,
                      rotateX: -5,
                      transition: { duration: 0.4 }
                    } : {}}
                    src={slide.jarImg} 
                    alt={slide.title} 
                    className="w-[460px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)] cursor-pointer"
                    style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>

      {/* Social Icons with Hover */}
      <div className="absolute top-[30px] right-8 flex items-center gap-4 z-40">
        {['f', 'ig', 'yt'].map((social, i) => (
          <React.Fragment key={social}>
            {i > 0 && <span className="text-white/20">/</span>}
            <motion.a 
              href="#" 
              className="text-white font-bold text-sm"
              whileHover={{ 
                scale: 1.3, 
                color: "#fbbf24",
                rotate: [0, -10, 10, 0]
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {social}
            </motion.a>
          </React.Fragment>
        ))}
      </div>

      {/* Navigation with Advanced Hover */}
      <div className="absolute bottom-[30px] right-8 flex items-center gap-5 z-40">
        <motion.button 
          onClick={() => swiperInstance?.slidePrev()}
          className="jam-nav-button font-staatliches text-[28px] text-white tracking-widest relative overflow-hidden px-4 py-2"
          whileHover={{ 
            scale: 1.1,
            color: "#fbbf24",
            textShadow: "0 0 20px rgba(251, 191, 36, 0.5)"
          }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            whileHover={{ x: -5 }}
            className="inline-block"
          >
            PREV
          </motion.span>
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-yellow-400"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
        
        <motion.span 
          className="text-white/20 text-xl"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          /
        </motion.span>
        
        <motion.button 
          onClick={() => swiperInstance?.slideNext()}
          className="jam-nav-button font-staatliches text-[28px] text-white tracking-widest relative overflow-hidden px-4 py-2"
          whileHover={{ 
            scale: 1.1,
            color: "#fbbf24",
            textShadow: "0 0 20px rgba(251, 191, 36, 0.5)"
          }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            whileHover={{ x: 5 }}
            className="inline-block"
          >
            NEXT
          </motion.span>
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-yellow-400"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </div>

    </div>
  );
}