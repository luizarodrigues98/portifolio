import { data } from "../data";

export default function Experience() {
  return (
    <section id="experiencias" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Experiência Profissional</SectionLabel>

        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f5c4] via-[#1e2530] to-transparent hidden md:block" />

          <div className="space-y-12">
            {data.experiences.map((exp, i) => (
              <div
                key={i}
                className="md:pl-10 relative glow-card border border-[#1e2530] bg-[#0d1117] p-6 md:p-8 rounded-sm"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[5px] top-8 w-[10px] h-[10px] rounded-full bg-[#00f5c4] hidden md:block shadow-[0_0_10px_rgba(0,245,196,0.6)]" />

                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#e2e8f0]">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-display font-semibold text-[#00f5c4]">
                        {exp.company}
                      </span>
                      <span className="text-[#1e2530]">·</span>
                      <span className="font-body text-xs text-[#8892a4]">
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <span className="font-body text-xs text-[#8892a4] border border-[#1e2530] px-3 py-1 rounded-sm whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {exp.project && (
                  <p className="font-body text-xs text-[#f000b8] mb-4 tracking-wider">
                    ▸ {exp.project}
                  </p>
                )}

                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex gap-3 text-sm text-[#8892a4] leading-relaxed">
                      <span className="text-[#00f5c4] mt-0.5 shrink-0">—</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-body text-xs text-[#00f5c4] tracking-[0.3em] uppercase">
        {children}
      </span>
      <div className="flex-1 h-px bg-gradient-to-r from-[#00f5c4]/40 to-transparent" />
    </div>
  );
}
