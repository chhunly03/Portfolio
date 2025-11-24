import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <NavBar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <motion.section 
          id="experience" 
          className="py-20 bg-white/50"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6">
            <motion.h2 
              className="text-3xl font-bold mb-6 text-gray-800"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Experience
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600 max-w-2xl leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Personal projects, freelance work, and internship-style learning—focused on 
              <span className="text-blue-600 font-semibold"> Spring Boot </span> 
              and 
              <span className="text-blue-600 font-semibold"> Next.js</span>. 
              Continuously expanding my skills through hands-on development.
            </motion.p>
          </div>
        </motion.section>
        <Contact />
      </main>
      <motion.footer 
        className="py-8 text-center text-sm text-gray-600 bg-white/80"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        © {new Date().getFullYear()} Chhunly Chorn — Built with Next.js & Tailwind
      </motion.footer>
    </div>
  );
}