"use client";
import { motion } from "framer-motion";
import { ArrowRight, Star, Zap, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/050508/ffffff?text=Dungeon+Background')] bg-cover bg-center opacity-30" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10">
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-6 bg-gradient-to-r from-white via-vault-blue to-vault-accent bg-clip-text text-transparent">
            MYSTIC VAULT
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl">
            Delve into the Vault. Master the Combo. Survive the shifting labyrinth.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-vault-accent hover:bg-purple-700 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(139,92,246,0.5)]">
              Buy on Steam
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full font-bold transition-all border border-white/10">
              Get on App Store
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 container mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Tactical Puzzles", icon: <Zap />, desc: "Deep combo mechanics requiring strategic foresight." },
            { title: "Roguelite Depth", icon: <Shield />, desc: "Classes, persistent upgrades, and a gold-rich economy." },
            { title: "Endless Trials", icon: <Star />, desc: "Daily bounties and procedurally shifting traps." },
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ y: -10 }} className="p-8 rounded-2xl bg-vault-surface border border-white/5 glass-card">
              <div className="mb-4 text-vault-accent">{item.icon}</div>
              <h3 className="text-2xl font-display mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}