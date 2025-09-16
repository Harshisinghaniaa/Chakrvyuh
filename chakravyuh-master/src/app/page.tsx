"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0D1117] text-[#F7FAFC]">
      <section className="relative overflow-hidden border-b" style={{ borderColor: "#334155" }}>
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-32 h-[720px] w-[720px] rounded-full blur-3xl opacity-20" style={{ background: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)" }} />
          <div className="absolute -bottom-40 right-0 h-[620px] w-[620px] rounded-full blur-3xl opacity-20" style={{ background: "linear-gradient(135deg, #1E3A8A, #4A90E2)" }} />
          <div className="absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_10%,#000_20%,transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
          <div className="flex flex-col items-center text-center">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs" style={{ border: "1px solid #334155", backgroundColor: "#0D1117" }}>
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: "#4A90E2" }} />
              Trinetra - AI - Graph - Quantum Alerts
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)" }}>
                AI-Powered Fraud Detection for India
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="mt-4 max-w-2xl text-base sm:text-lg" style={{ color: "#94A3B8" }}>
              Trinetra combines AI with Quantum-secured messaging to detect fraud and stop it before it spreads.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="px-6 text-white shadow-[0_0_20px_rgba(74,144,226,0.25)] hover:shadow-[0_0_30px_rgba(74,144,226,0.45)]" style={{ backgroundColor: "#4A90E2" }}>
                <Link href="/dashboard">Try Demo</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-6" style={{ borderColor: "#334155", color: "#F7FAFC", backgroundColor: "#0D1117" }}>
                <Link href="https://github.com/akshad-exe/chakravyuh.ai" target="_blank" rel="noreferrer">View GitHub</Link>
              </Button>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-6 text-sm sm:grid-cols-4" style={{ color: "#94A3B8" }}>
              <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: "#4A90E2" }} /> Behaviour-first Detection</span>
              <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: "#16A34A" }} /> Graph-based Mule Detection</span>
              <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: "#1E3A8A" }} /> Complaint-driven AI Memory</span>
              <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: "#FF4D4D" }} /> Quantum-Secured Alerts</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", WebkitBackgroundClip: "text", color: "transparent" }}>Architecture</h2>
            <p className="mt-2" style={{ color: "#94A3B8" }}>From payment ingestion to quantum-secured alerting.</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-5">
            <div className="md:col-span-3 rounded-xl p-6" style={{ backgroundColor: "#1E293B", border: "1px solid #334155" }}>
              <div className="h-56 w-full rounded-lg" style={{ background: "repeating-linear-gradient(45deg, rgba(51,65,85,0.6), rgba(51,65,85,0.6) 8px, rgba(30,41,59,0.6) 8px, rgba(30,41,59,0.6) 16px)" }} />
              <p className="mt-3 text-sm" style={{ color: "#94A3B8" }}>Placeholder diagram: Python Payment Service &rarr; Express.js Handler &rarr; AI Model &rarr; Quantum Messaging</p>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 gap-4">
              {[{ title: "Python Payment Service", desc: "Streams transactions and events." }, { title: "Express.js Handler", desc: "Validates, routes, and buffers payloads." }, { title: "AI Model", desc: "Scores risk and explains decisions." }, { title: "Quantum Messaging", desc: "Tamper-proof, e2e-secured alerts." }].map((item, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.05 }} className="rounded-xl p-4" style={{ backgroundColor: "#0D1117", border: "1px solid #334155" }}>
                  <div className="font-semibold" style={{ color: "#F7FAFC" }}>{item.title}</div>
                  <div className="mt-1 text-sm" style={{ color: "#94A3B8" }}>{item.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", WebkitBackgroundClip: "text", color: "transparent" }}>Key Features</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[{ title: "Behaviour-first Detection", color: "#4A90E2" }, { title: "Graph-based Mule Detection", color: "#16A34A" }, { title: "Complaint-driven AI Memory", color: "#1E3A8A" }, { title: "Quantum-Secured Alert System", color: "#FF4D4D" }].map((f, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.05 }} className="rounded-xl p-6 hover:scale-[1.02] transition-transform" style={{ backgroundColor: "#1E293B", border: "1px solid #334155", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
                <div className="h-10 w-10 rounded-md" style={{ background: f.color, opacity: 0.9 }} />
                <div className="mt-4 font-semibold">{f.title}</div>
                <p className="mt-2 text-sm" style={{ color: "#94A3B8" }}>Cutting-edge models and robust pipelines for actionable intelligence.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", WebkitBackgroundClip: "text", color: "transparent" }}>How It Works</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-4">
            {[{ step: "1", title: "Transaction", desc: "Raw events from payment rails." }, { step: "2", title: "AI Analysis", desc: "Feature extraction and inference." }, { step: "3", title: "Suspicion Score", desc: "Risk score with XAI reasons." }, { step: "4", title: "Quantum Alert", desc: "Secure, tamper-proof notification." }].map((s, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: idx * 0.05 }} className="rounded-xl p-5" style={{ backgroundColor: "#1E293B", border: "1px solid #334155" }}>
                <div className="text-sm" style={{ color: "#94A3B8" }}>Step {s.step}</div>
                <div className="mt-1 font-semibold">{s.title}</div>
                <p className="mt-1 text-sm" style={{ color: "#94A3B8" }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: "#0D1117", borderTop: "1px solid #334155", borderBottom: "1px solid #334155" }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-80">
            {[{ label: "Python" }, { label: "Node.js" }, { label: "Express" }, { label: "PyTorch / Sklearn" }, { label: "Quantum Messaging" }].map((t, idx) => (
              <div key={idx} className="rounded-md px-3 py-2 text-sm" style={{ border: "1px dashed #334155", color: "#94A3B8" }}>
                {t.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2 rounded-xl p-4" style={{ backgroundColor: "#1E293B", border: "1px solid #334155" }}>
            <div className="aspect-video w-full overflow-hidden rounded-lg">
              <iframe className="h-full w-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Trinetra Demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">Live Demo</h3>
              <p className="mt-2 text-sm" style={{ color: "#94A3B8" }}>Explore the dashboard and simulated transactions in real time.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button asChild size="lg" className="px-6 text-white" style={{ backgroundColor: "#4A90E2" }}>
                <Link href="/dashboard">Open Dashboard</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-6" style={{ borderColor: "#334155", color: "#F7FAFC" }}>
                <Link href="https://github.com/akshad-exe/chakravyuh.ai" target="_blank" rel="noreferrer">GitHub Repo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", WebkitBackgroundClip: "text", color: "transparent" }}>Impact</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[{ title: "For Banks", desc: "Reduce fraud losses, faster dispute resolution, improved CX." }, { title: "For Police", desc: "Actionable leads with mule networks and device links." }, { title: "For Regulators", desc: "Transparent, auditable AI with explainability." }].map((c, idx) => (
              <div key={idx} className="rounded-xl p-6" style={{ backgroundColor: "#1E293B", border: "1px solid #334155" }}>
                <div className="font-semibold">{c.title}</div>
                <p className="mt-2 text-sm" style={{ color: "#94A3B8" }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20" style={{ backgroundColor: "#0D1117" }}>
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold sm:text-3xl" style={{ backgroundImage: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", WebkitBackgroundClip: "text", color: "transparent" }}>Team Trinetra</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((idx) => (
              <div key={idx} className="rounded-xl p-5 text-center" style={{ backgroundColor: "#1E293B", border: "1px solid #334155" }}>
                <div className="mx-auto h-20 w-20 rounded-full bg-center bg-cover" style={{ backgroundImage: "url(/next.svg)", filter: "invert(1)" }} />
                <div className="mt-3 font-semibold">Member {idx}</div>
                <div className="text-sm" style={{ color: "#94A3B8" }}>Engineer</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl p-5" style={{ backgroundColor: "#0D1117", border: "1px dashed #334155" }}>
            <div className="font-semibold">Mentor</div>
            <div className="text-sm" style={{ color: "#94A3B8" }}>To be updated with mentor details.</div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
