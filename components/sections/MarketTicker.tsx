"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import { marketData } from "../../data/market";

export default function MarketTicker() {
  return (
    <section className="border-y border-white/10 bg-white/[0.03] backdrop-blur-md">
      <Container>
        <div className="flex overflow-hidden py-5">
          <motion.div
            className="flex gap-10 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: "linear",
            }}
          >
            {[...marketData, ...marketData].map((coin, index) => (
              <div
                key={`${coin.symbol}-${index}`}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3"
              >
                <div>
                  <p className="font-bold">{coin.symbol}</p>
                  <p className="text-sm text-gray-400">
                    {coin.name}
                  </p>
                </div>

                <div>
                  <p className="font-semibold">
                    {coin.price}
                  </p>

                  <p className="text-sm text-green-400">
                    {coin.change}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}