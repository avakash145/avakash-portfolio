import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Download, ExternalLink, BrainCircuit, Server, Trophy } from 'lucide-react';

const projects = [
  {
    title: 'Stock Market Intelligence Platform',
    desc: 'Production-style ML platform combining quantitative analytics, sentiment intelligence, forecasting models, and an AI financial assistant.',
    stack: ['Python', 'FastAPI', 'Airflow', 'LangChain', 'XGBoost', 'LSTM', 'Docker', 'MLflow'],
    github: 'https://github.com/avakash145/Stock-Market-Trend-Analyzer'
  },
  {
    title: 'Real to Ghibli Image Transformation',
    desc: 'Diffusion-model based generative AI system that transforms real images into Ghibli-inspired artwork through fine-tuned inference workflows.',
    stack: ['PyTorch', 'Diffusion Models', 'FastAPI', 'Generative AI'],
    github: 'https://github.com/avakash145/Real-to-Ghibli-Using-Diffusor-model-Fine-Tuning-'
  },
  {
    title: 'Smart Retail Shelf Intelligence',
    desc: 'Computer vision retail intelligence system using YOLO for product detection, shelf monitoring, and smart inventory insights.',
    stack: ['Python', 'YOLO', 'Computer Vision', 'Deep Learning'],
    github: 'https://github.com/avakash145/Smart-Retail-Shelf-Intelligence/tree/main'
  }
];

const skills = [
  'Python', 'C++', 'PyTorch', 'SQL', 'FastAPI', 'LangChain', 'Docker', 'MLflow', 'Git', 'Linux', 'NumPy', 'JAX', 'Generative AI', 'NLP', 'MLOps'
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_white,_transparent_35%)]" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col min-h-screen justify-center">
          <p className="uppercase tracking-[0.35em] text-zinc-400 text-xs md:text-sm">AI / ML Engineer</p>
          <h1 className="text-5xl md:text-8xl font-bold mt-6 leading-tight">Avakash<br/>Malaviya</h1>
          <p className="mt-8 text-zinc-300 text-lg md:text-2xl max-w-3xl leading-relaxed">
            Computer Science undergraduate building practical AI systems, production-oriented ML workflows, and intelligent backend applications.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="px-6 py-3 rounded-2xl bg-white text-black font-semibold">View Projects</a>
            <a href="#contact" className="px-6 py-3 rounded-2xl border border-zinc-700 hover:border-zinc-400 transition">Contact Me</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-zinc-300 text-sm md:text-base">
            <span className="flex items-center gap-2"><Phone size={18}/> +91 9909665466</span>
            <span className="flex items-center gap-2"><Mail size={18}/> malaviyaavakash700@gmail.com</span>
          </div>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-zinc-400 uppercase tracking-[0.25em] text-sm">About</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Engineering AI that solves real problems.</h2>
        </div>
        <p className="text-zinc-300 text-lg leading-relaxed">
          I am an AI/ML undergraduate at Nirma University focused on building credible, production-minded machine learning systems. My work spans retrieval-augmented applications, generative AI workflows, API-driven backend services, and practical MLOps engineering. I enjoy turning ideas into working products through rapid experimentation and strong engineering fundamentals.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-8"><BrainCircuit /><h2 className="text-3xl font-bold">Skills</h2></div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center hover:border-zinc-600 transition">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-10"><Server /><h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2></div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.15 }} className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-3xl p-6 hover:scale-[1.02] transition">
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="text-zinc-300 mt-4 leading-relaxed">{project.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => <span key={tech} className="text-xs px-3 py-2 rounded-full bg-zinc-800">{tech}</span>)}
              </div>
              <a 
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                <ExternalLink size={18} /> View Project
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-8"><Trophy /><h2 className="text-3xl font-bold">Achievements & Activity</h2></div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <ul className="space-y-4 text-zinc-300">
              <li>NASA Space Apps Challenge participant</li>
              <li>HackNUthon AI & engineering hackathon participant</li>
              <li>Odoo Hackathon full-stack development experience</li>
              <li>Codeforces competitive programming rating: 1385</li>
            </ul>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h3 className="text-xl font-semibold">Education</h3>
            <p className="mt-4 text-zinc-300">B.Tech in Artificial Intelligence & Machine Learning</p>
            <p className="text-zinc-400">Institute of Technology, Nirma University</p>
            <p className="text-zinc-400 mt-2">CGPA: 8.69 / 10</p>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-white text-black rounded-[2rem] p-8 md:p-14">
          <h2 className="text-4xl md:text-5xl font-bold">Let’s build something impactful.</h2>
          <p className="mt-6 text-lg max-w-2xl">Open to AI/ML internships, engineering collaborations, and startup opportunities.</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <a href="mailto:malaviyaavakash700@gmail.com" className="flex items-center gap-2 font-medium"><Mail/> Email</a>
            <a href="tel:+919909665466" className="flex items-center gap-2 font-medium"><Phone/> Call</a>
            <a href="https://github.com/avakash145" className="flex items-center gap-2 font-medium">GitHub</a>
            <a href="https://www.linkedin.com/in/malaviya-avakash-hemant-bhai-b4798b320" className="flex items-center gap-2 font-medium">LinkedIn</a>
            <a href="#" className="flex items-center gap-2 font-medium"><Download/> Resume</a>
            <a href="#" className="flex items-center gap-2 font-medium"><ExternalLink/> Wellfound</a>
          </div>
        </div>
      </section>
    </div>
  );
}