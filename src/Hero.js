import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import mb from "./assets/mb.jpg";

function Hero() {
  const navigate = useNavigate();

  // 🔥 animation variants
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${mb})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
      }}
    >
      {/* Overlay */}
      <div className="overlay">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Title */}
          <motion.h1 variants={item}>
            Megatron Camara <br />
            <span>React Developer</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={item}>
            I build modern, fast, and beautiful web experiences that convert.
          </motion.p>

          {/* Buttons */}
          <motion.div className="hero-buttons" variants={item}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/projects")}
            >
              View Projects
            </motion.button>

            <motion.button
              className="outline"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/contact")}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;