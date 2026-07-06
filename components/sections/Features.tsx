"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { features } from "../../data/features";

export default function Features() {
  return (
    <section className="py-24 bg-[#050816]">
      <Container>
        <div className="text-center">
          <h2 className="text-5xl font-bold">
            Why Choose CryptoX?
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Built with security, transparency, and performance at its core.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:-translate-y-2 hover:border-blue-500/40"
            >
              <h3 className="text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
