import React, { useEffect, useMemo, useRef, useState } from "react";
import "./hero.css";
import developerskillsAnimation from "../../animation/developerskills.json";
import Lottie from "lottie-react";
import { motion } from "motion/react";

function Hero() {
  const lottieRef = useRef();
  const [showLottie, setShowLottie] = useState(false);

  const animationData = useMemo(
    () => structuredClone(developerskillsAnimation),
    [],
  );

  useEffect(() => {
    const id = requestAnimationFrame(() => setShowLottie(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="hero flex">
      <div className="left-section">
        <div className="parent-avatar flex">
          <motion.img
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ damping: 10, type: "spring", stiffness: 100 }}
            className="avatar"
            src="./hanadiCV.jpg"
            alt="Hanadi"
          />
          <div className="icon-verified"></div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h5 variants={itemVariants} className="title main-title">
            Full-Stack Web Designer | Expert in Website and Application Problem Solving and Performance Optimization.
          </motion.h5>
          <br />

          <motion.h1 variants={itemVariants} className="title main-title">
            As a programmer, I convert ideas into code.
          </motion.h1>
          <br />
          <motion.h2 variants={itemVariants} className="title sub-title">
            Turn challenges into smart solutions.
          </motion.h2>
        </motion.div>

        <p className="subtitle">
          Innovative Full-Stack Web Developer with +6 years of experience in
          building scalable, high-performance web applications. Proficient in
          both front-end and back-end technologies, with a strong focus on
          optimizing code, enhancing user experience, and driving digital
          transformation. Successfully completed 10 projects and mentored 30
          aspiring developers, leading them to achieve successful results in the field.
        </p>

        <div className="skills-section">
          <h3 className="skills-title">Technical Expertise:</h3>
          <ul className="skills-list">
            <li><strong>Front-End:</strong> HTML5, CSS3, Bootstrap, React.js, Next.js</li>
            <li><strong>Back-End:</strong> PHP, Laravel, Node.js, MySQL, MongoDB, MS Server</li>
          </ul>
        </div>

        <p className="subtitle">
          Passionate about creating seamless web experiences,
          problem-solving, and leveraging modern frameworks to develop
          cutting-edge solutions. Constantly learning and staying up to date
          with the latest trends in web development.
        </p>

        {/* قسم أيقونات التواصل الاجتماعي المحدث */}
        <div className="all-icons flex">
          <a
            href="https://github.com/hanadiOkla"
            target="_blank"
            rel="noreferrer"
            className="icon icon-github"
            title="GitHub Profile"
          ></a>

          <a
            href="https://www.linkedin.com/in/hanadi-okla/"
            target="_blank"
            rel="noreferrer"
            className="icon icon-linkedin"
            title="LinkedIn Profile"
          ></a>

          <a
            href="https://wa.me/966533767072"
            target="_blank"
            rel="noreferrer"
            className="icon icon-whatsapp flex-center"
            title="Contact on WhatsApp"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 448 512"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
            </svg>
          </a>
        </div>
      </div>

      <div className="right-section animation">
        {showLottie && (
          <Lottie
            className="contact-animation"
            lottieRef={lottieRef}
            onLoadedImages={() => {
              if (lottieRef.current) {
                lottieRef.current.setSpeed(0.5);
              }
            }}
            animationData={animationData}
          />
        )}
      </div>
    </section>
  );
}

export default Hero;