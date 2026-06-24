import profilePic from "./assets/profile.jpeg";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import Aurora from "./components/Aurora";

function App() {
  const projects = [
    {
      title: "IntelliDocs AI",
      github: "https://github.com/RagneePrathap3/intellidocs-ai",
      tech: ["React", "Flask", "PostgreSQL", "Gemini AI"],
      description:
        "Enterprise document intelligence platform powered by RAG, Gemini AI, React, Flask and PostgreSQL.",
    },
    {
      title: "Cyber Threat Analysis System",
      tech: ["Python", "NLP", "BERT", "MITRE ATT&CK"],
      description:
        "MITRE ATT&CK based NLP platform that identifies cyber attack tactics and recommends mitigation strategies.",
    },
    {
      title: "Real-Time Content Propagation & Risk Analytics Dashboard",
      github:
        "https://github.com/RagneePrathap3/Real-Time-Content-Propagation-Risk-Analytics-Dashboard",
      tech: ["Power BI", "PostgreSQL", "NewsAPI"],
      description:
        "Power BI dashboard built on NewsAPI and PostgreSQL data to analyze topic distribution, content velocity, source influence and risk scoring in real time.",
    },
  ];

  // Reusable Gradient Heading
  const GradientHeading = ({ children }) => (
    <h2 className="text-4xl lg:text-5xl font-bold mb-10 bg-gradient-to-r from-[#F5A623] via-yellow-200 to-[#A855F7] bg-clip-text text-transparent w-fit">
      {children}
    </h2>
  );

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[#F5A623]/15 blur-[250px] rounded-full" />
        <div className="absolute top-[40%] right-0 w-[700px] h-[700px] bg-purple-500/15 blur-[250px] rounded-full" />
        <div className="absolute bottom-0 left-[30%] w-[700px] h-[700px] bg-sky-500/10 blur-[250px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-fit px-10 bg-gradient-to-r from-black/40 via-purple-900/20 to-black/40 backdrop-blur-xl border border-white/10 rounded-full">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="space-x-6 text-lg">
            <a href="#about" className="hover:text-[#F5A623] transition-colors">About</a>
            <a href="#projects" className="hover:text-[#F5A623] transition-colors">Projects</a>
            <a href="#contact" className="hover:text-[#F5A623] transition-colors">Contact</a>
            <a href="/Ragnee_Prathap_Resume_2026.pdf" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#F5A623] transition-colors">Resume</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0">
          <Aurora colorStops={["#F5A623", "#A855F7", "#0EA5E9"]} blend={0.6} amplitude={1.0} speed={0.5} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 backdrop-blur-md mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                Building AI-Powered Applications
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-[#F5A623] via-yellow-200 to-[#A855F7] bg-clip-text text-transparent">
                Ragnee Prathap
              </h1>
              <h2 className="text-3xl font-semibold text-[#F5A623] mb-6">
                Full Stack Developer • Data Analyst • Digital Transformation Professional
              </h2>
              <p className="text-gray-400 text-xl leading-8">
                I build intelligent web applications, automation systems and AI-powered solutions using React, Python, Flask, SQL and Azure.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl px-6 py-4">
                  <p className="text-3xl font-bold">1+</p>
                  <p className="text-gray-400 text-sm">Years Experience</p>
                </div>
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl px-6 py-4">
                  <p className="text-3xl font-bold">5+</p>
                  <p className="text-gray-400 text-sm">Apps Delivered</p>
                </div>
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl px-6 py-4">
                  <p className="text-3xl font-bold">B.Sc</p>
                  <p className="text-gray-400 text-sm">Data Science & Analytics</p>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <a href="#projects" className="bg-[#F5A623] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform">View Projects</a>
                <a href="#contact" className="border border-[#F5A623] px-8 py-4 rounded-full hover:bg-[#F5A623]/10 transition-colors">Contact Me</a>
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="flex justify-center">
              <img
                src={profilePic}
                alt="Ragnee"
                className="w-[380px] h-[380px] object-cover rounded-full border-4 border-[#F5A623] shadow-[0_0_100px_rgba(245,166,35,0.25)] hover:scale-105 transition-all duration-500"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <motion.section
        id="about"
        className="max-w-6xl mx-auto px-6 pt-20 pb-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <GradientHeading>About Me</GradientHeading>
        <div className="bg-white/5 backdrop-blur-md border border-[#F5A623]/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(245,166,35,0.08)] hover:border-[#F5A623]/40 transition-all duration-300">
          <p className="text-gray-300 text-lg leading-9">
            I'm a Full Stack Developer with a background in Data Science and Analytics.
            Currently working in Digital Transformation at Activus Industrial Design & Build, where I contribute to internal business applications, cloud deployments and process automation initiatives.
            I enjoy building AI-powered platforms, intelligent document systems and analytics solutions that solve real business problems.
          </p>
        </div>
      </motion.section>

      {/* Reduced Gap Divider */}
      <div className="flex justify-center py-4">
        <div className="w-40 h-px bg-gradient-to-r from-transparent via-[#F5A623] to-transparent opacity-50" />
      </div>

      {/* Skills */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <GradientHeading>Skills</GradientHeading>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Frontend", items: ["React", "JavaScript", "Tailwind CSS"] },
            { title: "Backend", items: ["Python", "Flask", "REST APIs"] },
            { title: "Data", items: ["SQL", "PostgreSQL", "Power BI"] },
            { title: "AI", items: ["RAG", "Gemini AI", "Machine Learning"] },
          ].map((skillGroup, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, borderColor: "rgba(245, 166, 35, 0.5)" }}
              className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 transition-all duration-300 cursor-default"
            >
              <h3 className="font-bold text-xl mb-4 text-[#F5A623]">{skillGroup.title}</h3>
              {skillGroup.items.map((item) => (
                <p key={item} className="text-gray-400 group-hover:text-white transition-colors">{item}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* What I Do */}
      <motion.section className="max-w-6xl mx-auto px-6 py-20">
        <GradientHeading>What I Do</GradientHeading>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Full Stack Development",
              desc: "Build modern web applications using React, Flask, PostgreSQL and REST APIs.",
            },
            {
              title: "AI Solutions",
              desc: "Develop RAG systems, AI assistants, document intelligence and automation workflows.",
            },
            {
              title: "Data & Analytics",
              desc: "Create dashboards, perform analysis and deliver business insights.",
            },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-[#F5A623]/40 transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-4 text-[#F5A623]">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section
        className="max-w-6xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <GradientHeading>Experience</GradientHeading>
        <div className="relative border-l-2 border-[#F5A623]/30 ml-4">
          <div className="mb-16 ml-8">
            <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />
            <p className="text-[#F5A623] font-semibold">Apr 2026 – Present</p>
            <h3 className="text-3xl font-semibold mt-2">Executive – Digital Transformation</h3>
            <p className="text-gray-400">Activus Industrial Design & Build Pvt Ltd</p>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>• Lead development and enhancement of internal business applications.</li>
              <li>• Manage Azure cloud deployments and production readiness.</li>
              <li>• Drive Agile sprint planning, testing and delivery through Jira.</li>
            </ul>
          </div>

          <div className="mb-16 ml-8">
            <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />
            <p className="text-[#F5A623] font-semibold">May 2025 – Apr 2026</p>
            <h3 className="text-3xl font-semibold mt-2">Graduate Engineer Trainee</h3>
            <p className="text-gray-400">Activus Industrial Design & Build Pvt Ltd</p>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>• Built internal web applications using Flask, React and SQL.</li>
              <li>• Supported cloud infrastructure and deployment activities.</li>
            </ul>
          </div>

          <div className="ml-8">
            <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />
            <p className="text-[#F5A623] font-semibold">Mar 2023 – Jan 2024</p>
            <h3 className="text-3xl font-semibold mt-2">Research Analyst Intern</h3>
            <p className="text-gray-400">Ooliga Research Pvt Ltd</p>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>• Performed data cleaning, analysis and exploratory data analysis using Python.</li>
              <li>• Built Tableau dashboards to visualize KPIs and business trends.</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <GradientHeading>Projects</GradientHeading>
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={project.title === "IntelliDocs AI" ? "lg:col-span-2" : ""}
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-purple-950/20 rounded-3xl p-8 border border-zinc-800 hover:border-[#F5A623] transition-all duration-300 h-full"
              >
                {project.title === "IntelliDocs AI" && (
                  <div className="mb-4 text-[#F5A623] text-sm font-semibold tracking-wider uppercase">★ Featured Project</div>
                )}
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-400 leading-7">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech?.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs rounded-full bg-[#F5A623]/10 border border-[#F5A623]/20">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.github && <div className="mt-6 text-[#F5A623] font-semibold">View Project →</div>}
              </motion.div>
            </a>
          ))}
        </div>
      </motion.section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-32 text-center">
        <GradientHeading>Get In Touch</GradientHeading>
        <p className="text-gray-400 mb-10 text-lg">
          Currently open to Software Engineering, Data Analytics and AI-focused opportunities.
        </p>
        <div className="flex justify-center gap-8 text-4xl">
          <a href="https://github.com/RagneePrathap3" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5A623] transition-transform hover:scale-110">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/ragnee-prathap/" target="_blank" rel="noopener noreferrer" className="hover:text-[#F5A623] transition-transform hover:scale-110">
            <FaLinkedin />
          </a>
          <a href="mailto:ragneekashyap@gmail.com" className="hover:text-[#F5A623] transition-transform hover:scale-110">
            <FaEnvelope />
          </a>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gray-500">© 2026 Ragnee Prathap</p>
          <p className="text-gray-600 text-sm mt-2">Built with React, Tailwind CSS and Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}

export default App;