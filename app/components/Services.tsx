"use client";
import { motion } from "framer-motion";

const zones = [
  {
    "name": "Main Hall",
    "desc": "Full-size snooker tables in a spacious, well-lit playing environment.",
    "img": "/photos/zone-1.jpg"
  },
  {
    "name": "VIP Room",
    "desc": "Private table booking for serious sessions and group play.",
    "img": "/photos/zone-2.jpg"
  },
  {
    "name": "Practice Area",
    "desc": "Dedicated practice tables for drilling breaks and positional play.",
    "img": "/photos/zone-3.jpg"
  },
  {
    "name": "Lounge & Refreshments",
    "desc": "Comfortable seating and refreshments between frames.",
    "img": "/photos/zone-4.jpg"
  }
];
const programs = [
  {
    "num": "01",
    "name": "Open Play",
    "desc": "Walk in and book a table — hourly or half-hourly sessions."
  },
  {
    "num": "02",
    "name": "Coaching Sessions",
    "desc": "One-on-one coaching to improve breaks, safety play, and positioning."
  },
  {
    "num": "03",
    "name": "Club Tournaments",
    "desc": "Regular in-house competitions — singles, doubles, and handicap formats."
  },
  {
    "num": "04",
    "name": "Group Bookings",
    "desc": "Private table reservations for groups, events, and corporate sessions."
  }
];

export default function Services() {
  return (
    <>
      <section id="training" className="relative py-28 bg-dark overflow-hidden">
        <div className="absolute inset-0 stripe-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-accent-400 text-xs uppercase tracking-[0.3em] font-bold">— The Tables</div>
              <h2 className="mt-4 display text-5xl lg:text-7xl text-chalk leading-[0.9]">
                Every table.<br /><span className="accent-gradient-text">Tournament ready.</span>
              </h2>
            </div>
            <p className="max-w-md text-chalk/70 text-lg leading-relaxed">
              Multiple full-size tables, maintained to professional standards — so your game is never limited by the venue.
            </p>
          </motion.div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {zones.map((z, i) => (
              <motion.div key={z.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ y: -6 }} className="group relative h-[320px] overflow-hidden bg-cover bg-center border-2 border-accent-500/20 hover:border-accent-500/60 transition" style={{ backgroundImage: `url(${z.img})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="display text-3xl text-chalk">{z.name}</div>
                  <div className="mt-2 text-sm text-chalk/75 leading-relaxed">{z.desc}</div>
                </div>
                <div className="absolute top-0 left-0 w-full h-1 bg-accent-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28 bg-charcoal overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="text-accent-400 text-xs uppercase tracking-[0.3em] font-bold">— Sessions</div>
            <h2 className="mt-4 display text-5xl lg:text-7xl text-chalk max-w-3xl leading-[0.9]">
              Pick your session.<br /><span className="accent-gradient-text">We set the table.</span>
            </h2>
          </motion.div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-smoke">
            {programs.map((p, i) => (
              <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: i * 0.1 }} className="group relative p-10 border-r border-b border-smoke hover:bg-smoke/50 transition-all duration-500">
                <div className="display text-6xl text-smoke group-hover:text-accent-500 transition-colors">{p.num}</div>
                <h3 className="mt-6 display text-3xl text-chalk">{p.name}</h3>
                <p className="mt-3 text-chalk/65 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}