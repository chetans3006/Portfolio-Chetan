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
      className="relative overflow-hidden py-28 bg-[#D8B17A]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        {/* Paper */}
        <div className="absolute inset-0 bg-[#D8B17A]" />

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

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h1 className="font-mono text-5xl md:text-7xl font-black uppercase tracking-tight text-[#2D2722]">
            Projects & Experience
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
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
                  y: -12,
                }}
                className="group overflow-hidden rounded-3xl bg-[#2F2F2F] border border-[#474747] shadow-2xl"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden p-8 pb-0">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={project.images[activeIdx]}
                      alt={project.title}
                      className="w-full h-auto max-h-[350px] object-contain transition duration-700 group-hover:scale-105"
                    />

                    {/* Dark Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Previous */}
                    <button
                      onClick={() => prevImage(project)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-xl bg-black/50 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 hover:bg-[#8C6A44]"
                    >
                      <ChevronLeft size={22} />
                    </button>

                    {/* Next */}
                    <button
                      onClick={() => nextImage(project)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-xl bg-black/50 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 hover:bg-[#8C6A44]"
                    >
                      <ChevronRight size={22} />
                    </button>

                    {/* Image Counter */}
                    <div className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {activeIdx + 1} / {project.images.length}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-8">
                  {/* Project Title */}
                  <motion.h3
                    whileHover={{ x: 4 }}
                    className="mb-5 font-mono text-3xl font-black uppercase tracking-wide text-[#F4D6A0]"
                  >
                    {project.title}
                  </motion.h3>

                  {/* Description */}
                  <p className="mb-8 flex-1 text-lg leading-9 text-[#ECE4DA]">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-8 flex flex-wrap gap-3">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{
                          scale: 1.08,
                          y: -3,
                        }}
                        className="rounded-full border border-[#8C6A44] bg-[#3B3B3B] px-4 py-2 text-sm font-semibold text-[#F4D6A0] transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="mb-8 h-px w-full bg-gradient-to-r from-[#8C6A44] via-[#F4D6A0]/40 to-transparent" />

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between">
                    {" "}
                    {/* Code Button */}
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{
                        scale: 1.05,
                        y: -4,
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-3 rounded-xl bg-[#8C6A44] px-6 py-3 font-semibold text-[#F4D6A0] shadow-lg transition-all duration-300 hover:bg-[#9C7345]"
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
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-3 rounded-xl border-2 border-[#8C6A44] px-6 py-3 font-semibold text-[#F4D6A0] transition-all duration-300 hover:bg-[#8C6A44] hover:text-white"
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
