import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsData } from "../data/skills";

const categories = [
  {
    title: "Frontend",
    skills: skillsData.frontend,
  },
  {
    title: "Backend",
    skills: skillsData.backend,
  },
  {
    title: "Additional",
    skills: skillsData.tools,
  },
];

function SkillPill({ skill }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.button
        whileHover={{
          y: -4,
          scale: 1.03,
        }}
        whileTap={{
          scale: 0.96,
        }}
        className="rounded-xl border border-[#8C6A44] bg-[#3B3B3B] px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#F4D6A0] transition-all duration-300 hover:border-[#F4D6A0] hover:bg-[#8C6A44] hover:text-white shadow-lg"
      >
        <span className="mr-2">{skill.icon}</span>
        {skill.name}
      </motion.button>

      {/* Tooltip only on desktop/tablet */}
      <div className="hidden sm:block">
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 10,
                scale: 0.95,
              }}
              transition={{
                duration: 0.2,
              }}
              className="absolute left-1/2 top-full z-50 mt-4 w-56 sm:w-64 -translate-x-1/2 rounded-2xl border border-[#8C6A44] bg-[#2D2722] p-4 sm:p-5 shadow-2xl"
            >
              <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#8C6A44] bg-[#2D2722]" />

              <div className="mb-4 flex items-center gap-3">
                <span className="text-3xl">{skill.icon}</span>

                <h3 className="font-bold text-[#F4D6A0]">{skill.name}</h3>
              </div>

              <div className="mb-4 h-px bg-[#8C6A44]" />

              <p className="text-[#ECE4DA]">
                Experience:
                <span className="ml-2 font-semibold text-[#F4D6A0]">
                  {skill.experience}
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 bg-[#D8B17A]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#D8B17A]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0,0,0,.8) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="absolute top-0 left-0 h-[700px] w-[700px] rounded-full bg-white/20 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[650px] w-[650px] rounded-full bg-amber-900/10 blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mb-12 sm:mb-16 lg:mb-20 text-center lg:text-left"
        >
          <h1 className="font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#2D2722]">
            Skills
          </h1>

          <div className="mt-4 h-1 w-20 sm:w-24 lg:w-28 rounded-full bg-[#2D2722] mx-auto lg:mx-0" />
        </motion.div>

        <div className="space-y-8 sm:space-y-10">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -6,
              }}
              className="rounded-3xl border border-[#474747] bg-[#2D2722] p-5 sm:p-6 lg:p-8 shadow-[0_20px_60px_rgba(0,0,0,.35)]"
            >
              {/* Category Header */}
              <div className="mb-6 sm:mb-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-[#8C6A44] font-bold text-[#F4D6A0]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="font-mono text-xl sm:text-2xl font-black uppercase tracking-wider text-[#F4D6A0]">
                  {category.title}
                </h2>

                <div className="hidden sm:block h-px flex-1 bg-[#8C6A44]/40" />
              </div>

              {/* Skills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
                {category.skills.map((skill) => (
                  <SkillPill key={skill.name} skill={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
