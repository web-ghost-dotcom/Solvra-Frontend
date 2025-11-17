'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useState } from 'react';
import CodeVisualization from './components/CodeVisualization';
import SpecificationExample from './components/SpecificationExample';
import VerificationOutput from './components/VerificationOutput';
import StreamingTerminal from './components/StreamingTerminal';
import Card3D from './components/Card3D';

const GeometricBackground = dynamic(() => import('./components/GeometricBackground'), { ssr: false });

export default function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const scrollToWaitlist = () => {
    const element = document.getElementById('waitlist');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call - replace with actual endpoint
    await new Promise(resolve => setTimeout(resolve, 1000));

    setSubmitStatus('success');
    setIsSubmitting(false);
    setEmail('');

    // Reset success message after 3 seconds
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const terminalLines = [
    '$ solvra verify TokenContract.sol',
    'Loading contract bytecode...',
    'Building symbolic state...',
    'Exploring execution paths...',
    '  ✓ Path 1/256: SAT (42ms)',
    '  ✓ Path 128/256: SAT (38ms)',
    '  ✓ Path 256/256: SAT (45ms)',
    'All assertions verified successfully.',
    'Total time: 1.2s'
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <GeometricBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-8xl font-light tracking-tight mb-6">
              SOLVRA
            </h1>
            <p className="text-xl md:text-2xl font-light text-zinc-400 mb-4 tracking-wide">
              Complete Blockchain Symbolic Executor
            </p>
            <p className="text-base md:text-lg text-zinc-500 max-w-2xl mx-auto mb-12 leading-relaxed">
              Advanced formal verification for smart contracts. Exhaustively explore all execution paths,
              detect vulnerabilities, and mathematically prove correctness before deployment.
            </p>

            <div className="flex gap-6 justify-center items-center flex-wrap">
              <motion.button
                onClick={scrollToWaitlist}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-medium tracking-wide hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Get Started
              </motion.button>
              <motion.a
                href="/docs"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-zinc-700 font-medium tracking-wide hover:border-zinc-500 transition-colors inline-block"
              >
                Documentation
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Solvra Section */}
      <section className="relative bg-black py-32 border-b border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-8 tracking-tight">
                What is Solvra?
              </h2>
              <div className="space-y-6 text-zinc-400 leading-relaxed">
                <p>
                  Solvra is a next-generation formal verification engine
                  that goes beyond traditional testing. Instead of running your contract with specific inputs,
                  Solvra explores <span className="text-white">all possible execution paths simultaneously</span> using
                  symbolic values.
                </p>
                <p>
                  By encoding program semantics as SMT (Satisfiability Modulo Theories) constraints and leveraging
                  state-of-the-art solvers like Z3, Solvra can <span className="text-white">mathematically prove</span> that
                  certain properties hold—or find concrete counterexamples when they don&apos;t.
                </p>
                <p>
                  Built in Rust for performance and reliability, Solvra operates at the EVM bytecode level,
                  ensuring <span className="text-white">zero semantic gap</span> between what you verify and what executes on-chain.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="border-l-2 border-zinc-800 pl-4">
                  <div className="text-2xl font-light mb-1">Symbolic</div>
                  <div className="text-sm text-zinc-500">Explores all paths</div>
                </div>
                <div className="border-l-2 border-zinc-800 pl-4">
                  <div className="text-2xl font-light mb-1">Formal</div>
                  <div className="text-sm text-zinc-500">Mathematical proofs</div>
                </div>
                <div className="border-l-2 border-zinc-800 pl-4">
                  <div className="text-2xl font-light mb-1">Fast</div>
                  <div className="text-sm text-zinc-500">Distributed solving</div>
                </div>
                <div className="border-l-2 border-zinc-800 pl-4">
                  <div className="text-2xl font-light mb-1">Precise</div>
                  <div className="text-sm text-zinc-500">Bytecode-level</div>
                </div>
              </div>
            </div>
            <div>
              <StreamingTerminal lines={terminalLines} speed={40} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="border-y border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'Verification Speed', value: '< 100ms', desc: 'Average constraint solving time' },
              { label: 'Code Coverage', value: '100%', desc: 'Symbolic path exploration' },
              { label: 'Vulnerabilities Found', value: '1000+', desc: 'Critical bugs prevented' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-light mb-2 tracking-tight">{stat.value}</div>
                <div className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-1">{stat.label}</div>
                <div className="text-xs text-zinc-600">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Demo Video Section */}
      <section className="relative bg-black py-32">
        <GeometricBackground />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">
              See it in action
            </h2>
            <p className="text-center text-zinc-500 mb-16 text-lg">
              Watch how Solvra verifies complex smart contract invariants
            </p>

            <div className="aspect-video bg-zinc-900 border border-zinc-800 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-900 to-black opacity-50" />
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="relative z-10 w-20 h-20 border-2 border-white rounded-full flex items-center justify-center cursor-pointer"
              >
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
              </motion.div>
              <div className="absolute bottom-6 left-6 text-zinc-600 text-sm font-mono">
                [Demo Video Placeholder]
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative bg-black py-32 border-t border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-4xl md:text-5xl font-light mb-20 tracking-tight text-center"
          >
            Technical Capabilities
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Symbolic Execution Engine',
                description: 'Explores all possible execution paths simultaneously, uncovering edge cases and vulnerabilities that traditional testing misses. Handles loops, conditionals, and complex control flow with path explosion mitigation.'
              },
              {
                title: 'SMT Constraint Solving',
                description: 'Leverages state-of-the-art Z3 solver for mathematical proof generation, ensuring correctness at the formal logic level. Supports bit-vectors, arrays, and custom theories for EVM semantics.'
              },
              {
                title: 'Distributed Architecture',
                description: 'Scales verification across multiple nodes for parallel constraint solving, reducing verification time exponentially. Built-in load balancing and fault tolerance for production deployments.'
              },
              {
                title: 'EVM Bytecode Analysis',
                description: 'Direct bytecode-level verification ensures what you verify is exactly what executes on-chain, with zero abstraction loss. Supports all EVM opcodes including DELEGATECALL and CREATE2.'
              }
            ].map((feature, i) => (
              <Card3D key={i} delay={i * 0.1}>
                <h3 className="text-xl font-medium mb-3 tracking-wide">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed">{feature.description}</p>
              </Card3D>
            ))}
          </div>
        </div>
      </section>

      {/* Specification Example Section */}
      <section className="relative bg-black py-32 border-t border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">
              Write specifications, not tests
            </h2>
            <p className="text-center text-zinc-500 mb-16 text-lg max-w-3xl mx-auto">
              Express your security properties as formal assertions. Solvra automatically generates
              test cases covering all possible behaviors, finding bugs that manual testing would miss.
            </p>
            <SpecificationExample />
          </motion.div>
        </div>
      </section>

      {/* Verification Output Wall Section */}
      <section className="relative bg-black py-32 border-t border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light text-center mb-4 tracking-tight">
              Verification in action
            </h2>
            <p className="text-center text-zinc-500 mb-16 text-lg">
              Real-time feedback with detailed counterexamples and proof traces
            </p>
            <VerificationOutput />
          </motion.div>
        </div>
      </section>

      {/* Code Example Section */}
      <section className="relative bg-black py-32 border-t border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-light mb-6 tracking-tight">
              Formal verification made simple
            </h2>
            <p className="text-zinc-500 mb-12 text-lg">
              Write verification properties in Rust. CBSE handles the complexity.
            </p>
            <CodeVisualization />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="waitlist" className="relative bg-black py-32 border-t border-zinc-900">
        <GeometricBackground />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
              Join the waitlist
            </h2>
            <p className="text-zinc-500 mb-12 text-lg max-w-2xl mx-auto">
              Be the first to know when Solvra launches. Get early access to the most advanced
              formal verification tool for smart contracts.
            </p>

            <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitStatus('idle');
                  }}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
                  disabled={isSubmitting}
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  disabled={isSubmitting}
                  className={`px-8 py-4 font-medium tracking-wide transition-colors ${isSubmitting
                    ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
                    : 'bg-white text-black hover:bg-zinc-200'
                    }`}
                >
                  {isSubmitting ? 'Joining...' : 'Join Waitlist'}
                </motion.button>
              </div>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-green-400 text-sm"
                >
                  ✓ You&apos;re on the list! We&apos;ll be in touch soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-red-400 text-sm"
                >
                  Please enter a valid email address.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-zinc-900 bg-black py-12">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-zinc-600 text-sm">
              © 2025 Solvra. Complete Blockchain Symbolic Executor.
            </div>
            <div className="flex gap-8 text-sm">
              <a href="/docs" className="text-zinc-500 hover:text-white transition-colors">Documentation</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">GitHub</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Research</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
