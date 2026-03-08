import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { 
  Terminal, 
  Search, 
  ChevronRight,
  Menu,
  Bug,
  FileCode,
  ShieldCheck,
  Zap
} from 'lucide-react';



// --- Components ---

const Navbar = ({ email, setEmail, handleSignup, isSubmitting, setMessage }: { 
  email: string, 
  setEmail: (e: string) => void, 
  handleSignup: (e?: React.FormEvent | React.MouseEvent) => void,
  isSubmitting: boolean,
  setMessage: (m: string) => void
}) => {


  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {


    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="base-container">
        <div className={`glass-effect rounded-2xl px-6 py-3 flex items-center justify-between transition-all ${scrolled ? 'mx-4' : ''}`}>
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Terminal className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Nova<span className="text-primary">AI</span></span>


          </div>
          <div className="hidden lg-flex items-center gap-8">

            {['Features', 'Demo', 'Docs', 'Pricing'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-text-muted hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm-flex items-center gap-2">

              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white-5 border border-white-10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary-50 transition-all w-32 md-w-48"

              />
            </div>
            <button 
              onClick={(e) => handleSignup(e)}
              disabled={isSubmitting}
              className="bg-primary hover:bg-secondary text-white px-4 md:px-6 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 whitespace-nowrap"
            >
              {isSubmitting ? '...' : 'Join Beta'}
            </button>
            <button 
              className="lg-hidden text-white p-2 hover-bg-white-5 rounded-lg transition-all"
              onClick={() => setMessage('Menu coming soon!')}
            >
              <Menu size={24} />
            </button>
          </div>


        </div>
      </div>
    </nav>
  );
};

const Hero = ({ email, setEmail, handleSignup, isSubmitting }: {
  email: string,
  setEmail: (e: string) => void,
  handleSignup: () => void,
  isSubmitting: boolean
}) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="bg-glow top-[-100px] right-[-100px] opacity-20"></div>
      <div className="bg-glow bottom-[-100px] left-[-100px] opacity-20" style={{background: 'var(--secondary)'}}></div>
      
      <div className="base-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass-effect text-xs font-bold text-primary mb-6 tracking-wider uppercase">
              Next-Gen AI Development
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Coding at the Speed of <span className="gradient-text">Thought.</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed">
              Experience the world's most advanced AI agent for developers. Nova AI understands your entire codebase, refactors with precision, and automates the tedious parts of development.
            </p>

            <div className="mb-10 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white-5 border border-white-10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-primary-50 transition-all"

                />
                <button 
                  onClick={() => handleSignup()}
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-2xl font-bold transition-all disabled:opacity-50"
                >
                  {isSubmitting ? '...' : 'Get Early Access'}
                </button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm-w-auto glass-effect hover-bg-white-5 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group cursor-pointer"

              >
                View Documentation <ChevronRight size={20} className="group-hover-translate-x-1 transition-transform" />

              </button>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};


const FeatureCard = ({ icon: Icon, title, desc, delay, onClick }: { 
  icon: any, title: string, desc: string, delay: number, onClick: () => void 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    onClick={onClick}
    className="glass-effect p-8 rounded-3xl transition-all group cursor-pointer"
    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
    whileHover={{ scale: 1.03, borderColor: 'rgba(139,92,246,0.5)' }}
  >
    <div className="w-14 h-14 rounded-2xl bg-primary-10 flex items-center justify-center mb-6 group-hover-scale-110 transition-transform">
      <Icon className="text-primary" size={28} />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-text-muted leading-relaxed mb-6">{desc}</p>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600 }}>
      Learn More <ChevronRight size={16} />
    </div>
  </motion.div>
);


const Features = () => {
  const [selected, setSelected] = useState<null | typeof features[0]>(null);

  const features = [
    {
      icon: Search,
      title: "Code Understanding",
      desc: "Nova AI maps your entire repository, understanding complex relationships across files, languages, and architectures.",
      details: [
        "Instant semantic search across your entire codebase",
        "Dependency graph visualization and impact analysis",
        "Multi-language and multi-framework awareness",
        "Context-aware code completions and refactors",
      ],
      delay: 0.1
    },
    {
      icon: Bug,
      title: "Proactive Debugging",
      desc: "Identify logic flaws and security vulnerabilities in real-time with automated fix suggestions and impact analysis.",
      details: [
        "Static analysis for common bug patterns",
        "Security vulnerability scanning (OWASP, CVEs)",
        "One-click automated patch suggestions",
        "Root cause analysis with call stack tracing",
      ],
      delay: 0.2
    },
    {
      icon: FileCode,
      title: "Smart Documentation",
      desc: "Generate and maintain comprehensive documentation that stays in perfect sync with every code change automatically.",
      details: [
        "Auto-generate JSDoc, Markdown, and OpenAPI specs",
        "Detects stale docs on every commit",
        "Inline comment generation for complex logic",
        "README and changelog automation",
      ],
      delay: 0.3
    },
    {
      icon: ShieldCheck,
      title: "Automated Testing",
      desc: "Intelligently generate unit and integration tests to ensure maximum coverage and system stability.",
      details: [
        "Auto-generate Jest, Pytest, and Vitest test suites",
        "Coverage gap analysis and test suggestions",
        "Mutation testing to validate test quality",
        "E2E test scaffolding for critical user flows",
      ],
      delay: 0.4
    },
    {
      icon: Zap,
      title: "Workflow Automation",
      desc: "Streamline repetitive tasks like migrations, refactors, and dependency updates with autonomous agent actions.",
      details: [
        "Automated dependency upgrades with breaking change detection",
        "Database migration generation from schema diffs",
        "CI/CD pipeline optimization suggestions",
        "Code style enforcement and auto-formatting",
      ],
      delay: 0.5
    }
  ];

  return (
    <section id="features" className="py-20 md:py-32">
      <div className="base-container">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Engineered for <span className="gradient-text">Performance.</span></h2>
          <p className="text-text-muted max-w-2xl mx-auto">Built by developers, for developers. Nova AI integrates seamlessly into your existing workflow.</p>

        </div>
        <div className="grid md-grid-cols-2 lg-grid-cols-3 gap-8">

          {features.map((f, i) => (
            <FeatureCard key={i} {...f} onClick={() => setSelected(f)} />
          ))}
        </div>

      </div>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 200,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--surface)', border: '1px solid rgba(139,92,246,0.4)',
                borderRadius: '1.5rem', padding: '2.5rem', maxWidth: '28rem', width: '100%'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', background: 'hsla(250,80%,65%,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <selected.icon size={28} style={{ color: 'var(--primary)' }} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{selected.title}</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.7 }}>{selected.desc}</p>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                {selected.details.map((d, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--primary)', marginTop: '2px', flexShrink: 0 }}>✓</span>
                    {d}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setSelected(null)}
                style={{
                  width: '100%', background: 'var(--primary)', color: 'white',
                  border: 'none', borderRadius: '0.75rem', padding: '0.875rem 1.5rem',
                  fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};


const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="base-container">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <Terminal className="text-primary" size={20} />
          <span className="font-bold">Nova AI</span>

        </div>
        <div className="flex gap-8 text-sm text-text-muted">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">Discord</a>
        </div>
        <div className="text-sm text-text-muted">
          © 2026 Nova AI. Built with precision.

        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSignup = async (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    if (!email) {
      setMessage('Please enter a valid email.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:8001/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        if (response.status === 422) {
          setMessage('Please enter a valid email address.');
        } else {
          setMessage(data.detail || 'An unexpected error occurred.');
        }
        return;
      }

      setMessage(data.message || 'Successfully joined the beta!');
      setEmail('');
    } catch (error) {
      setMessage('Cannot connect to the backend. Please try again later.');
    } finally {

      setIsSubmitting(false);
      setTimeout(() => setMessage(''), 5000);
    }
  };


  return (
    <div className="app-wrapper min-h-screen">
      <Navbar 
        email={email} 
        setEmail={setEmail} 
        handleSignup={handleSignup} 
        isSubmitting={isSubmitting} 
        setMessage={setMessage}
      />

      <main>
        <Hero email={email} setEmail={setEmail} handleSignup={handleSignup} isSubmitting={isSubmitting} />
        <Features />
      </main>
      <Footer />

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-100 glass-effect px-6 py-4 rounded-2xl text-sm font-medium border-primary-50 shadow-2xl"

          >

            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

