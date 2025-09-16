"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  useEffect(() => {
    const scriptId = "lottie-player-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-fuchsia-500 to-emerald-500" />

      {/* Content */}
      <section className="flex-1 bg-white">
        <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
          <div className="absolute -z-10 -top-20 -left-16 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 bg-fuchsia-300" />
          <div className="absolute -z-10 top-10 -right-10 w-[420px] h-[420px] rounded-full blur-3xl opacity-20 bg-emerald-300" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <p className="text-sm inline-flex items-center gap-2 rounded-full border bg-white/60 backdrop-blur px-3 py-1 text-muted-foreground">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-400" /> Oops! The path is lost in the maze
              </p>
              <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                404 • Page Not Found
              </h1>
              <p className="mt-3 text-muted-foreground">
                Looks like you ventured into a complex formation and missed the exit 🚧🧭. In the epic of Mahabharata, the
                <span className="font-semibold"> Chakravyuh</span> was a formidable spiral battle formation. Our project,
                <span className="font-semibold"> Chakravyuh</span>, draws inspiration from this legendary strategy—only here, the maze is made of suspicious transactions and hidden mule networks.
              </p>

              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p>• <span className="font-medium">Problem Statement</span>: AI model for suspicious transaction detection 🤖💳</p>
                <p>• <span className="font-medium">How we help</span>: Behaviour-first anomaly detection, graph-based mule discovery, and explainable decisions ✨</p>
                <p>• <span className="font-medium">Stay safe</span>: Quantum-secured alerts—fast, tamper-proof, and resilient 🔐⚡</p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button asChild className="bg-gradient-to-r from-sky-600 via-fuchsia-600 to-emerald-600 text-white">
                  <Link href="/">Go to Home 🏠</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard">Open Dashboard 📊</Link>
                </Button>
              </div>
            </div>

            <div className="order-1 md:order-2 flex items-center justify-center">
              {/* Lottie animation via web component (works after script loads) */}
              {/* Using a security/404 themed animation from LottieFiles CDN */}
              {/* @ts-ignore */}
              <lottie-player
                autoplay
                loop
                mode="normal"
                src="https://assets9.lottiefiles.com/private_files/lf30_editor_ujchbzkj.json"
                style={{ width: "100%", height: "320px", maxWidth: "420px" }}
              />
            </div>
          </div>
        </div>
      </section>


    </main>
  );
} 