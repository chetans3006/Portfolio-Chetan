import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";

function Contact() {
  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      value: "@chetans3006",
      url: "https://github.com/chetans3006",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Chetaniya Sharma",
      url: "https://www.linkedin.com/in/chetaniya-sharma-082657319",
    },
    {
      icon: Mail,
      label: "Email",
      value: "chetansharmasehajpal@gmail.com",
      url: "mailto:chetansharmasehajpal@gmail.com",
    },
  ];

  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section
      id="contact"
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
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-4 uppercase tracking-[8px] font-semibold text-[#8C6A44]">
            CONTACT
          </p>

          <h2 className="font-mono text-5xl md:text-7xl font-black uppercase tracking-tight text-[#2D2722]">
            Let's Build Something Amazing
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center"
        >
          {" "}
          <motion.div variants={itemVariants} className="w-full max-w-3xl">
            <div className="rounded-3xl border border-[#474747] bg-[#2D2722] p-10 shadow-[0_20px_60px_rgba(0,0,0,.35)]">
              <h3 className="mb-10 text-center font-mono text-3xl font-black uppercase tracking-wide text-[#F4D6A0]">
                Connect With Me
              </h3>
              <div className="space-y-5">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      x: 8,
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className="group flex items-center justify-between rounded-2xl border border-[#474747] bg-[#3B3B3B] p-5 transition-all duration-300 hover:border-[#8C6A44] hover:bg-[#454545]"
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#8C6A44] text-[#F4D6A0] transition-all duration-300 group-hover:scale-110">
                        <social.icon size={26} />
                      </div>

                      <div>
                        <h4 className="text-xl font-bold text-[#F4D6A0]">
                          {social.label}
                        </h4>

                        <p className="mt-1 text-[#ECE4DA]">{social.value}</p>
                      </div>
                    </div>

                    <motion.span
                      whileHover={{
                        x: 4,
                      }}
                      className="text-2xl text-[#F4D6A0]"
                    >
                      →
                    </motion.span>
                  </motion.a>
                ))}
              </div>
              {/* Quick Information */}

              {/* CTA Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -6,
                  scale: 1.01,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                }}
                viewport={{ once: true }}
                className="mt-12 rounded-3xl border border-[#8C6A44] bg-[#1F1F1F] p-10 text-center shadow-[0_20px_60px_rgba(0,0,0,.35)]"
              >
                <h3 className="mb-4 font-mono text-3xl font-black uppercase tracking-wide text-[#F4D6A0]">
                  Ready to Work Together?
                </h3>

                <p className="mx-auto mb-8 max-w-xl text-lg leading-8 text-[#ECE4DA]">
                  I'm actively looking for Frontend Developer internships,
                  freelance opportunities and exciting projects where I can
                  build modern, high-quality web applications.
                </p>

                <motion.a
                  href="mailto:chetansharmasehajpal@gmail.com"
                  whileHover={{
                    scale: 1.05,
                    y: -4,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="inline-flex items-center gap-3 rounded-xl bg-[#8C6A44] px-8 py-4 text-lg font-semibold text-[#F4D6A0] shadow-lg transition-all duration-300 hover:bg-[#A77A49]"
                >
                  <Mail size={22} />
                  Let's Connect
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
