import { useState } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

import { projectsData } from "../data/projects";

function Projects() {
  const [currentImage, setCurrentImage] = useState({});

  const nextImage = (project) => {
    setCurrentImage((prev) => ({
      ...prev,
      [project.id]: ((prev[project.id] || 0) + 1) % project.images.length,
    }));
  };

  const prevImage = (project) => {
    setCurrentImage((prev) => ({
      ...prev,
      [project.id]:
        ((prev[project.id] || 0) - 1 + project.images.length) %
        project.images.length,
    }));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 bg-[#D8B17A]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#D8B17A]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(60,45,25,.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(60,45,25,.15) 1px, transparent 1px)
            `,
            backgroundSize: "54px 54px",
          }}
        />

        {/* Noise */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(0,0,0,.8) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Glow */}
        <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-white/20 blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[650px] h-[650px] rounded-full bg-amber-900/10 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 lg:mb-20 text-center lg:text-left"
        >
          <h1 className="font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-[#2D2722]">
            Projects & Experience
          </h1>

          <div className="mt-4 h-1 w-20 sm:w-24 lg:w-28 rounded-full bg-[#2D2722] mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {projectsData.map((project, index) => {
            const activeIdx = currentImage[project.id] || 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="group overflow-hidden rounded-3xl bg-[#2F2F2F] border border-[#474747] shadow-2xl"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden p-4 sm:p-6 lg:p-8 pb-0">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={project.images[activeIdx]}
                      alt={project.title}
                      className="w-full h-52 sm:h-72 lg:h-[350px] object-contain transition duration-700 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Previous */}
                    <button
                      onClick={() => prevImage(project)}
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur transition hover:bg-[#8C6A44]"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {/* Next */}
                    <button
                      onClick={() => nextImage(project)}
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-black/50 text-white backdrop-blur transition hover:bg-[#8C6A44]"
                    >
                      <ChevronRight size={20} />
                    </button>

                    {/* Counter */}
                    <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {activeIdx + 1} / {project.images.length}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-8">
                  {/* Title */}
                  <motion.h3
                    whileHover={{ x: 4 }}
                    className="mb-4 text-2xl sm:text-3xl font-mono font-black uppercase tracking-wide text-[#F4D6A0]"
                  >
                    {project.title}
                  </motion.h3>

                  {/* Description */}
                  <p className="mb-6 flex-1 text-base sm:text-lg leading-7 sm:leading-8 text-[#ECE4DA]">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{
                          scale: 1.08,
                          y: -3,
                        }}
                        className="rounded-full border border-[#8C6A44] bg-[#3B3B3B] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#F4D6A0]"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="mb-6 h-px w-full bg-gradient-to-r from-[#8C6A44] via-[#F4D6A0]/40 to-transparent" />
                  {/* Footer */}
                  <div className="mt-auto flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                    {/* GitHub Button */}
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        scale: 1.05,
                        y: -4,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl bg-[#8C6A44] px-6 py-3 font-semibold text-[#F4D6A0] shadow-lg transition-all duration-300 hover:bg-[#9C7345]"
                    >
                      <Github size={20} />
                      Code
                    </motion.a>

                    {/* Live Demo Button */}
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        scale: 1.05,
                        y: -4,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                      className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-xl border-2 border-[#8C6A44] px-6 py-3 font-semibold text-[#F4D6A0] transition-all duration-300 hover:bg-[#8C6A44] hover:text-white"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
