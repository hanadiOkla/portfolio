import React, { useRef } from 'react'
import './hero.css'
import developerskillsAnimation from '../../animation/developerskills.json'
import Lottie from 'lottie-react'
import { motion, scale } from "motion/react"

function Hero() {
    const lottieRef = useRef();
    return (
        <section className='hero flex'>
            <div className='left-section'>
                <div className='parent-avatar flex'>
                    <motion.img
                        initial={{transform:'scale(0)'}}
                        animate={{transform:'scale(1)' }}
                        transition={{ damping: 6, type:"spring" , stiffness:80}}
                        className='avatar' src="./hanadiCV.jpg" alt="" />
                    <div className='icon-verified'></div>

                </div>
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className='title'
                >
                    Software designer, founder, and astronaut.
                </motion.h1>
                <p className='subtitle'>
                    I’m Hanadi, a software designer and entrepreneur based in Ryiadh City.
                    I’m the founder and CEO of Planetaria,
                    where we develop technologies that empower regular people to explore space on their own terms.
                </p>
                <div className="all-icons flex">
                    <div className="icon icon-x"></div>
                    <div className="icon icon-instagram"></div>
                    <div className="icon icon-github"></div>
                    <div className="icon icon-linkedin"></div>
                </div>
            </div>
            <div className='right-section animation'>
                {/* //use website https://lottiereact.com/ */}
                <Lottie
                    className='contact-animation'
                    lottieRef={lottieRef}
                    onLoadedImages={() => {
                        lottieRef.current.setSpeed(0.5);
                    }}
                    animationData={developerskillsAnimation}
                />

            </div>
        </section>
    )
}

export default Hero
