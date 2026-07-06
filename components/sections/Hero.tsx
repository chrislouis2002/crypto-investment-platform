"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#050816]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[220px]" />

        <div className="absolute right-20 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-[180px]" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 mx-auto max-w-5xl py-32 text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 backdrop-blur-xl">
            <span className="mr-2 h-2 w-2 rounded-full bg-green-400" />

            <span className="text-sm font-medium tracking-wide text-blue-200">
              Trusted Digital Investment Platform
            </span>
          </div>

          {/* Heading */}

          <h1 className="mt-10 text-6xl font-black leading-[1.05] tracking-tight text-white md:text-8xl">
            Invest in the
            <br />

            <span className="bg-gradient-to-r from-white via-blue-300 to-cyan-400 bg-clip-text text-transparent">
              Future of Crypto
            </span>
          </h1>

          {/* Paragraph */}

          <p className="mx-auto mt-10 max-w-3xl text-xl leading-9 text-gray-300">
            Securely grow your digital assets with institutional-grade
            security, advanced portfolio analytics, real-time market
            intelligence, and a beautifully designed investment experience.
          </p>

          {/* Buttons */}

          <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
            <Button>Start Investing</Button>

            <button className="rounded-2xl border border-white/10 bg-white/5 px-8 py-3 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-blue-400 hover:bg-white/10">
              Learn More
            </button>
          </div>
        </motion.div>
      </Container>

      {/* Floating Card 1 */}

      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
        }}
        className="absolute left-12 top-44 hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:block"
      >
        <p className="text-sm text-gray-400">Portfolio</p>

        <h3 className="mt-2 text-3xl font-bold text-white">$245,820</h3>

        <p className="mt-2 text-green-400">▲ +12.84%</p>
      </motion.div>

      {/* Floating Card 2 */}

      <motion.div
        animate={{
          y: [0, 18, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
        }}
        className="absolute bottom-40 right-12 hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:block"
      >
        <p className="text-sm text-gray-400">Bitcoin</p>

        <h3 className="mt-2 text-3xl font-bold text-white">$108,245</h3>

        <p className="mt-2 text-green-400">▲ +2.45%</p>
      </motion.div>
    </section>
  );
}