import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef } from "react";
import { styles } from '../styles';
import { ComputersCanvas } from './canvas';

export default function Hero() {
  const ref = useRef(null);

  // Track scroll progress of the pinned section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"], 
  });

  // Map scroll progress to animation values
  const scale = useTransform(scrollYProgress, [0, 1], [1, 3]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      ref={ref} 
      className="relative h-[200vh]" // section height = 2x viewport
    >
      {/* Sticky container (pinned until scroll passes) */}
      <motion.div
        style={{ scale, opacity }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="sticky top-0 h-screen flex flex-col justify-center items-center"
      >
        <div className={`${styles.paddingX} max-w-7xl mx-auto flex flex-row items-start gap-5`}>
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-[#915eff]" />
            <div className="w-1 sm:h-80 h-40 violet-gradient" />
          </div>
          <div>
            <h1 className={`${styles.heroHeadText} text-white`}>
              Hi, I'm <span className="text-[#915eff]">Lakshmana Shri</span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-white-100`}>
              I'm an ECE student passionate about VLSI Front-End design, Image Processing, and Embedded Systems.
            </p>
          </div>
        </div>

        {/* nav motion box */}
        <div className="absolute xs:bottom-10 bottom-64 w-full flex justify-center items-center">
          <a href="#about">
            <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
              <motion.div
                animate={{ y: [0, 24, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                className="w-3 h-3 rounded-full bg-secondary mb-1"
              />
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
