import profileImage from "../assets/profile.png";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Code2,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";

function Hero() {
  const fullText = "Frontend Developer";

  const [displayedText, setDisplayedText] = useState("");

  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    if (textIndex >= fullText.length) return;

    const timer = setTimeout(() => {
      setDisplayedText(fullText.slice(0, textIndex + 1));
      setTextIndex((prev) => prev + 1);
    }, 70);

    return () => clearTimeout(timer);
  }, [textIndex, fullText]);
  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },

    visible: {
      opacity: 1,

      y: 0,

      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center bg-[#D8B17A] pt-28">
      {/* Background */}

      <div className="absolute inset-0">
        {/* Paper */}

        <div className="absolute inset-0 bg-[#D8B17A]" />

        {/* Noise */}

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0,0,0,.8) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Light */}

        <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-white/20 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-900/10 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-10"
          >
            {/* Heading */}
            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight">
                <span className="text-[#2D2722]">Chetaniya</span>

                <br />

                <span className="text-[#2D2722]">Sharma</span>
              </h1>
            </motion.div>

            {/* Typing */}
            <motion.div variants={itemVariants}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                <span className="text-[#4B3A2C]">I'm a </span>

                <span className="text-[#8C5B2F]">{displayedText}</span>

                <span className="animate-pulse text-[#8C5B2F]">|</span>
              </h2>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-5"
            >
              {/* View Projects */}

              <motion.button
                whileHover={{
                  scale: 1.05,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                onClick={() =>
                  document.getElementById("projects")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="group flex items-center gap-3 rounded-xl bg-[#2D2722] px-8 py-4 text-[#F4D6A0] font-semibold shadow-xl transition-all duration-300 hover:bg-black"
              >
                <Code2 size={20} />
                View Projects
                <ExternalLink
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </motion.button>

              {/* Resume */}

              <motion.a
                href="/chetan_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.05,
                  y: -4,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="inline-flex items-center gap-3 rounded-xl border-2 border-[#2D2722] px-8 py-4 font-semibold text-[#2D2722] transition-all duration-300 hover:bg-[#2D2722] hover:text-[#F4D6A0]"
              >
                <Download size={20} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social Icons */}

            <motion.div variants={itemVariants} className="flex gap-4">
              {[
                {
                  icon: <Github size={20} />,
                  link: "https://github.com/chetans3006",
                },
                {
                  icon: <Linkedin size={20} />,
                  link: "https://www.linkedin.com/in/chetaniya-sharma-082657319",
                },
                {
                  icon: <Mail size={20} />,
                  link: "mailto:chetansharmasehajpal@gmail.com",
                },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{
                    scale: 1.15,
                    y: -6,
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8B6A44] bg-[#2D2722] text-[#F4D6A0] shadow-lg transition-all hover:bg-black"
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* Stats */}
          </motion.div>
          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center mt-12 lg:mt-0"
          >
            {/* Glow */}

            <div className="absolute w-[450px] h-[450px] rounded-full bg-[#8C6A44]/20 blur-[120px]" />

            {/* Outer Ring */}

            <motion.div
              animate={{ rotate: 0 }}
              transition={{
                duration: 0,
                ease: "linear",
              }}
              className="absolute w-[420px] h-[420px] rounded-full border-2 border-dashed border-[#8C6A44]/50"
            />

            {/* Inner Ring */}

            <motion.div
              animate={{ rotate: 0 }}
              transition={{
                duration: 0,

                ease: "linear",
              }}
              className="absolute w-[340px] h-[340px] rounded-full border border-[#8C6A44]/30"
            />

            {/* Profile */}

            <motion.div>
              <div className="w-72 h-72 md:w-[390px] md:h-[390px] rounded-full overflow-hidden border-[7px] border-[#8C6A44] shadow-[0_0_80px_rgba(82,61,35,.35)]">
                <img
                  src={profileImage}
                  alt="Chetaniya Sharma"
                  className="w-full h-full object-cover transition duration-700 hover:scale-110"
                />
              </div>
            </motion.div>

            {/* Floating Icons */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
