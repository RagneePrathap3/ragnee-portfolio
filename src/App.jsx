import profilePic from "./assets/profile.jpeg";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function App() {
  const skills = [
    "Python",
    "SQL",
    "React",
    "Flask",
    "PostgreSQL",
    "Azure",
    "Power BI",
    "Tableau",
    "Machine Learning",
    "Business Analysis",
    "RAG",
    "Gemini AI",
  ];

  const projects = [
    {
      title: "IntelliDocs AI",
      github: "https://github.com/RagneePrathap3/intellidocs-ai",
      description:
        "Enterprise document intelligence platform powered by RAG, Gemini AI, React, Flask and PostgreSQL.",
    },
    {
      title: "Cyber Threat Analysis System",
      description:
        "MITRE ATT&CK based NLP platform that identifies cyber attack tactics and recommends mitigation strategies.",
    },
    {
  title: "Real-Time Content Propagation & Risk Analytics Dashboard",
  github:
    "https://github.com/RagneePrathap3/Real-Time-Content-Propagation-Risk-Analytics-Dashboard",
  description:
    "Power BI dashboard built on NewsAPI and PostgreSQL data to analyze topic distribution, content velocity, source influence and risk scoring in real time.",
},
  ];

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen">

      {/* Background Glow */}

      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">

        <div className="absolute top-20 left-20 w-96 h-96 bg-[#F5A623]/20 blur-[150px] rounded-full" />

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/20 blur-[150px] rounded-full" />

      </div>

      {/* Navbar */}

      <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-[#F5A623]">
            RP
          </h1>

          <div className="space-x-8 text-lg">
            <a href="#about" className="hover:text-[#F5A623]">
              About
            </a>

            <a href="#projects" className="hover:text-[#F5A623]">
              Projects
            </a>

            <a href="#contact" className="hover:text-[#F5A623]">
              Contact
            </a>
          </div>

        </div>
      </nav>

      {/* Hero */}

      <section className="min-h-screen flex items-center px-6">

        <div className="max-w-7xl mx-auto w-full">

  <div className="grid lg:grid-cols-2 gap-12 items-center">

    {/* LEFT */}

    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
<div className="inline-flex items-center px-4 py-2 rounded-full border border-[#F5A623]/40 bg-[#F5A623]/10 text-[#F5A623] text-sm mb-6">
  Available for SDE & Analyst Roles
</div>
      <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6">
        Ragnee Prathap
      </h1>

      <h2 className="text-3xl font-semibold text-[#F5A623] mb-6">
        Software Engineer • Data Analyst • AI Developer
      </h2>

      <p className="text-gray-400 text-xl leading-8">
        Building production web applications,
        AI-powered platforms and analytics solutions
        using Python, React, Flask, SQL and Azure.
      </p>

      <div className="mt-10 flex gap-4">

        <a
          href="#projects"
          className="bg-[#F5A623] text-black px-8 py-4 rounded-full font-semibold"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-[#F5A623] px-8 py-4 rounded-full"
        >
          Contact Me
        </a>

      </div>

    </motion.div>

    {/* RIGHT */}

    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="flex justify-center"
    >

      <img
        src={profilePic}
        alt="Ragnee"
        className="w-[350px] h-[350px] object-cover rounded-full border-4 border-[#F5A623] shadow-[0_0_60px_rgba(245,166,35,0.3)]"
      />

    </motion.div>

  </div>

</div>

      </section>

      {/* About */}

      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-20"
      >

        <h2 className="text-4xl font-bold mb-10 text-[#F5A623]">
          About Me
        </h2>

        <div className="bg-zinc-900 rounded-3xl p-8 md:p-12">

          <p className="text-gray-300 text-lg leading-9">

            Hey, I'm Ragnee! A full-stack developer with a
            data science background based in Bengaluru.

            <br /><br />

            I currently work at Activus Industrial Design & Build
            where I build and maintain production web applications
            using Python, Flask, React and Azure. I also handle
            cloud deployments and make sure things don't break at 9am.

            <br /><br />

            Outside of work, I build AI-driven applications and analytics platforms. Recent projects include IntelliDocs AI, a Cyber Threat Analysis System, and a Real-Time Content Propagation & Risk Analytics Dashboard leveraging Python, React, Flask, PostgreSQL, Power BI, and Generative AI.


            <br /><br />

            I'm currently open to SDE and Analyst roles.
            If something I've built catches your eye,
            I'd love to connect.

          </p>

        </div>
<div className="flex flex-wrap gap-3 mt-8">

  {[
    "Python",
    "React",
    "Flask",
    "SQL",
    "Azure",
    "PostgreSQL",
    "RAG",
    "Gemini AI"
  ].map((tech) => (
    <span
      key={tech}
      className="px-4 py-2 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/20"
    >
      {tech}
    </span>
  ))}

</div>

      </section>

      

      {/* Stats */}

      

        
<section className="max-w-6xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-bold mb-12 text-[#F5A623]">
    Experience
  </h2>

  <div className="relative border-l-2 border-[#F5A623]/30 ml-4">

    {/* Current Role */}

    <div className="mb-16 ml-8">

      <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />

      <p className="text-[#F5A623] font-semibold">
        Apr 2026 – Present
      </p>

      <h3 className="text-3xl font-semibold mt-2">
        Executive – Digital Transformation
      </h3>

      <p className="text-gray-400">
        Activus Industrial Design & Build Pvt Ltd
      </p>

      <ul className="mt-4 space-y-2 text-gray-300">

        <li>
          • Lead development and enhancement of internal business applications.
        </li>

        <li>
          • Manage Azure cloud deployments and production readiness.
        </li>

        <li>
          • Conduct stakeholder demonstrations and solution walkthroughs.
        </li>

        <li>
          • Drive Agile sprint planning, testing and delivery through Jira.
        </li>

      </ul>

    </div>

    {/* GET */}

    <div className="mb-16 ml-8">

      <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />

      <p className="text-[#F5A623] font-semibold">
        May 2025 – Apr 2026
      </p>

      <h3 className="text-3xl font-semibold mt-2">
        Graduate Engineer Trainee
      </h3>

      <p className="text-gray-400">
        Activus Industrial Design & Build Pvt Ltd
      </p>

      <ul className="mt-4 space-y-2 text-gray-300">

        <li>
          • Built internal web applications using Flask, React and SQL.
        </li>

        <li>
          • Supported cloud infrastructure and deployment activities.
        </li>

        <li>
          • Worked closely with business stakeholders on digital initiatives.
        </li>

      </ul>

    </div>

    {/* Ooliga */}

    <div className="ml-8">

      <div className="absolute w-4 h-4 bg-[#F5A623] rounded-full -left-[9px] mt-2" />

      <p className="text-[#F5A623] font-semibold">
        Mar 2023 – Jan 2024
      </p>

      <h3 className="text-3xl font-semibold mt-2">
        Research Analyst Intern
      </h3>

      <p className="text-gray-400">
        Ooliga Research Pvt Ltd
      </p>

      <ul className="mt-4 space-y-2 text-gray-300">

        <li>
          • Performed data cleaning, analysis and exploratory data analysis using Python.
        </li>

        <li>
          • Built Tableau dashboards to visualize KPIs and business trends.
        </li>

        <li>
          • Prepared analytical reports and business recommendations.
        </li>

      </ul>

    </div>

  </div>

</section>



      

      {/* Projects */}

      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-20"
      >

        <h2 className="text-4xl font-bold mb-10 text-[#F5A623]">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {projects.map((project) => (
  <a
    key={project.title}
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
  >
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 hover:border-[#F5A623] transition h-full"
    >

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              {project.github && (
  <div className="mt-6 text-[#F5A623] font-semibold">
    View Project →
  </div>
)}

            </motion.div>
            </a>
          ))}

        </div>

      </section>

      {/* Contact */}

      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 py-20 text-center"
      >

        <h2 className="text-4xl font-bold mb-6 text-[#F5A623]">
          Interested in working together?
        </h2>

        <p className="text-gray-400 mb-10">
          Currently open to Software Engineering,
          Data Analytics and AI-focused opportunities.
        </p>

        <div className="flex justify-center gap-8 text-4xl">

          <a
  href="https://github.com/RagneePrathap3"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-[#F5A623] transition"
>
  <FaGithub />
</a>

          <a
  href="https://www.linkedin.com/in/ragnee-prathap/"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-[#F5A623] transition"
>
  <FaLinkedin />
</a>

          <a
  href="mailto:ragneekashyap@gmail.com"
  className="hover:text-[#F5A623] transition"
>
            <FaEnvelope />
          </a>

        </div>

      </section>
<footer className="border-t border-zinc-800 py-8 mt-20">

  <div className="max-w-6xl mx-auto px-6 text-center">

    <p className="text-gray-500">
      © 2026 Ragnee Prathap
    </p>

    <p className="text-gray-600 text-sm mt-2">
      Built with React, Tailwind CSS and Framer Motion
    </p>

  </div>

</footer>

    </div>
  );
}

export default App;