"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Code2, BrainCircuit, Terminal, Menu, X } from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <main>
      {/* Navigation */}
      <nav style={{ padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'fixed', width: '100%', top: 0, zIndex: 50, background: 'var(--bg-primary)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>
          <span className="glow-text">AR</span>.Portfolio
        </div>
        
        <div className="desktop-nav" style={{ gap: '2rem' }}>
          <a href="#about" className="nav-link">About <span className="hide-mobile">(私について)</span></a>
          <a href="#skills" className="nav-link">Skills <span className="hide-mobile">(スキル)</span></a>
          <a href="#projects" className="nav-link">Projects <span className="hide-mobile">(仕事)</span></a>
          <a href="#contact" className="nav-link">Contact <span className="hide-mobile">(連絡先)</span></a>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div style={{ position: 'fixed', top: '4.5rem', left: 0, width: '100%', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', zIndex: 49 }}>
          <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About (私について)</a>
          <a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>Skills (スキル)</a>
          <a href="#projects" className="nav-link" onClick={() => setIsMenuOpen(false)}>Projects (仕事)</a>
          <a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact (連絡先)</a>
        </div>
      )}

      {/* Hero Section */}
      <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="glow-text" style={{ fontSize: '1.25rem', marginBottom: '1rem', letterSpacing: '2px' }}>こんにちは世界, I'm</h2>
            <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
              <span className="glow-text">Aqeel</span> Rayhan. <br />
              <span style={{ color: 'var(--text-secondary)' }}>I build AI & Web Systems.</span> <br/>
              <span style={{ color: 'var(--accent-purple)', fontSize: 'clamp(1.2rem, 4vw, 1.5rem)', opacity: 0.5, fontWeight: 400, letterSpacing: '4px' }}>人工知能エンジニア</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '2.5rem' }}>
              Informatics Engineering student passionate about pushing the boundaries of AI, Machine Learning, and Modern Web Development.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="#projects" className="glow-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                View My Work <ArrowRight size={20} />
              </a>
              <a href="#contact" className="outline-btn">Contact Me</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section container">
        <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', marginBottom: '2rem' }}>About <span className="glow-text">Me</span> <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: 'var(--glass-border)' }}>/ 私について</span></h2>
        <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
          <div className="grid-2-cols">
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                I am an Informatics Engineering student with a deep fascination for Artificial Intelligence and Fullstack Development. I bridge the gap between complex ML models and seamless user interfaces.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                My journey involves training neural networks, optimizing APIs, and crafting intuitive frontend experiences that make AI accessible.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <BrainCircuit size={28} color="var(--accent-cyan)" />
                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>AI/ML Engineer Path</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Code2 size={28} color="var(--accent-purple)" />
                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>Fullstack Web Developer</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Terminal size={28} color="white" />
                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>CS Student @ University</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section container">
        <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', marginBottom: '2rem' }}>Core <span className="glow-text">Skills</span> <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: 'var(--glass-border)' }}>/ スキル</span></h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {/* AI/ML */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BrainCircuit size={24} /> Machine Learning
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {["Python", "PyTorch", "TensorFlow", "CNN", "Scikit-Learn", "Pandas", "NumPy", "GenAI"].map(skill => (
                <span key={skill} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>{skill}</span>
              ))}
            </div>
          </div>
          
          {/* Frontend */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code2 size={24} /> Frontend UI/UX
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "UI Design"].map(skill => (
                <span key={skill} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>{skill}</span>
              ))}
            </div>
          </div>

          {/* Backend / DE */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Terminal size={24} /> Backend & Tools
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {["FastAPI", "Node.js", "SQL", "Docker", "Git", "Hugging Face", "Groq API", "Llama 3"].map(skill => (
                <span key={skill} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section container">
        <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', marginBottom: '2rem' }}>Featured <span className="glow-text">Projects</span> <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: 'var(--glass-border)' }}>/ プロジェクト</span></h2>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
          
          {/* Project 1 */}
          <a href="https://github.com/Aqeel-Singsongsang/ai-chatbot-jap" target="_blank" rel="noreferrer" className="glass-panel" style={{ display: 'block', overflow: 'hidden', textDecoration: 'none', transition: 'transform 0.3s ease' }}>
            <div style={{ height: '200px', background: 'linear-gradient(45deg, #091221, #1a2942)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BrainCircuit size={64} color="var(--accent-cyan)" opacity={0.5} />
            </div>
            <div style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Japanese Learning AI Chatbot</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                A highly interactive language learning assistant powered by <strong>Llama 3.3 70B</strong> and <strong>Whisper</strong> via the <strong>Groq API</strong>. It features near-instantaneous Voice-to-Text processing, dynamic AI persona switching, context-aware translation modes, and persistent conversation memory using SQL databases. Architected with a robust <strong>FastAPI</strong> backend and a seamless <strong>Next.js</strong> glassmorphism UI.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>#Next.js</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>#FastAPI</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>#Whisper</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>#Llama3</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>#GroqAPI</span>
              </div>
            </div>
          </a>

          {/* Project 2 */}
          <a href="https://huggingface.co/spaces/aqeelrayhan/concrete-crack-detection" target="_blank" rel="noreferrer" className="glass-panel" style={{ display: 'block', overflow: 'hidden', textDecoration: 'none', transition: 'transform 0.3s ease' }}>
            <div style={{ height: '200px', background: 'linear-gradient(45deg, #100a1f, #22123d)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Terminal size={64} color="var(--accent-purple)" opacity={0.5} />
            </div>
            <div style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Concrete Crack Detection</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                A robust Convolutional Neural Network (CNN) model for detecting structural cracks in concrete, deployed with a web interface on Hugging Face.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>#Python</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>#TensorFlow</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>#ComputerVision</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>#CNN</span>
              </div>
            </div>
          </a>

        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="section container" style={{ textAlign: 'center', paddingBottom: '3rem' }}>
        <div className="glass-panel" style={{ padding: '4rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.5rem)' }}>Let's <span className="glow-text">Connect</span> <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: 'var(--glass-border)' }}>/ 連絡先</span></h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px' }}>
            I'm currently looking for new opportunities as an AI Engineer or Fullstack Developer. My inbox is always open.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="https://github.com/Aqeel-Singsongsang" target="_blank" rel="noreferrer" className="outline-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Github size={20} /> GitHub
            </a>
            <a href="https://linkedin.com/in/aqeelrayhan" target="_blank" rel="noreferrer" className="outline-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Linkedin size={20} /> LinkedIn
            </a>
            <a href="mailto:contact@aqeelrayhan.com" className="outline-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={20} /> Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
