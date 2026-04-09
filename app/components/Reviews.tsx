"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    "initial": "A",
    "text": "139 reviews and the place keeps earning them. Tables are perfectly maintained, staff is professional, and the atmosphere is proper club-level.",
    "name": "A regular",
    "note": "Open play"
  },
  {
    "initial": "M",
    "text": "Best snooker club in Allama Iqbal Town — no debate. The VIP room alone is worth it for serious players.",
    "name": "A club member",
    "note": "VIP sessions"
  },
  {
    "initial": "Z",
    "text": "Joined the weekly tournament and the level of play is impressive. Good competition, good tables, good environment.",
    "name": "A player",
    "note": "Club tournament"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-dark overflow-hidden">
      <div className="absolute inset-0 stripe-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center">
          <div className="text-accent-400 text-xs uppercase tracking-[0.3em] font-bold">— What Members Say</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-chalk leading-[0.9]">
            Real results.<br /><span className="accent-gradient-text">Real reviews.</span>
          </h2>
        </motion.div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: i * 0.1 }} className="relative p-8 bg-charcoal border-l-4 border-accent-500">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-accent-400 text-accent-400" />)}
              </div>
              <p className="text-chalk/80 leading-relaxed italic">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 bg-accent-500 flex items-center justify-center display text-xl text-dark">{r.initial}</div>
                <div>
                  <div className="text-chalk font-bold text-sm">{r.name}</div>
                  <div className="text-accent-400 text-xs uppercase tracking-wider">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}