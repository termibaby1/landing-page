import { ArrowLeft, Clock3, Orbit, Target } from "lucide-react";
import { motion } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";
import { roadmapItems } from "@/features/roadmap/data/roadmapData";

export default function RoadmapDetail() {
  const { slug } = useParams();
  const item = roadmapItems.find((entry) => entry.slug === slug);

  if (!item) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="aurora-bg" />

      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke workspace
        </Link>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="glass-panel mt-6 rounded-[34px] p-6 lg:p-8"
        >
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5">Roadmap detail</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/8 px-3 py-1.5">
              <Clock3 className="h-4 w-4" />
              {item.duration}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/8 px-3 py-1.5">
              <Orbit className="h-4 w-4" />
              Level {item.level}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl leading-tight text-white lg:text-6xl">{item.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">{item.summary}</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[28px] border border-white/8 bg-white/5 p-5">
              <div className="mb-4 inline-flex items-center gap-2 text-cyan-200">
                <Target className="h-4 w-4" />
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Tujuan belajar</p>
              </div>

              <div className="space-y-3">
                {item.goals.map((goal) => (
                  <div key={goal} className="rounded-2xl border border-white/8 bg-slate-950/20 px-4 py-3 text-sm leading-7 text-slate-200">
                    {goal}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-slate-950/35 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Topik inti</p>
              <div className="mt-4 space-y-3">
                {item.topics.map((topic, index) => (
                  <div key={topic} className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Langkah {index + 1}</p>
                    <p className="mt-2 text-sm text-slate-100">{topic}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[24px] border border-cyan-300/18 bg-cyan-300/8 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-100">Outcome</p>
                <p className="mt-2 text-sm leading-7 text-slate-100">{item.outcome}</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
