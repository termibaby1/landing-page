import { useState } from "react";
import { ArrowRight, Orbit, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { RoadmapItem } from "@/features/roadmap/data/roadmapData";
import { cn } from "@/lib/utils";

type RoadmapPanelProps = {
  items: RoadmapItem[];
};

const levelLabel: Record<RoadmapItem["level"], string> = {
  dasar: "Fondasi",
  menengah: "Build",
  lanjutan: "Scale",
};

export default function RoadmapPanel({ items }: RoadmapPanelProps) {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <section className="glass-panel rounded-[30px] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Roadmap</p>
          <h3 className="font-display text-2xl text-white">Jalur belajar AI yang bisa dieksplor</h3>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/5 px-3 py-2 text-xs text-slate-300 lg:flex">
          <Orbit className="h-3.5 w-3.5 text-cyan-200" />
          Klik node untuk membuka detail
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          {items.map((item, index) => {
            const isActive = item.id === activeItem?.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06, duration: 0.28 }}
                className={cn(
                  "group relative flex w-full items-start gap-4 rounded-[26px] border p-4 text-left transition",
                  isActive
                    ? "border-cyan-300/50 bg-white/10"
                    : "border-white/8 bg-white/5 hover:border-white/15 hover:bg-white/10",
                )}
              >
                <div className="mt-1 flex flex-col items-center">
                  <span
                    className={cn(
                      "h-4 w-4 rounded-full border-4 transition",
                      isActive ? "border-cyan-200 bg-cyan-300 shadow-[0_0_24px_rgba(125,211,252,0.6)]" : "border-slate-500 bg-slate-800",
                    )}
                  />
                  {index < items.length - 1 ? <span className="mt-2 h-12 w-px bg-white/12" /> : null}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/8 bg-slate-950/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-300">
                      {levelLabel[item.level]}
                    </span>
                    <span className="text-xs text-slate-400">{item.duration}</span>
                  </div>
                  <p className="mt-3 text-base font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{item.summary}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeItem ? (
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
              className="rounded-[28px] border border-white/8 bg-gradient-to-br from-white/10 to-white/5 p-5"
            >
              <div className="flex items-center gap-2 text-cyan-200">
                <Sparkles className="h-4 w-4" />
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Detail tahap</p>
              </div>

              <h4 className="mt-4 font-display text-3xl text-white">{activeItem.title}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">{activeItem.outcome}</p>

              <div className="mt-5 space-y-3">
                {activeItem.topics.map((topic) => (
                  <div
                    key={topic}
                    className="rounded-2xl border border-white/8 bg-slate-950/20 px-4 py-3 text-sm text-slate-200"
                  >
                    {topic}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate(`/roadmap/${activeItem.slug}`)}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Pelajari lebih dalam
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
