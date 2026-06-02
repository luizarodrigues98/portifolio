import { data } from "../data";

export default function Education() {
  return (
    <section id="formacao" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Formação</SectionLabel>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.education.map((edu, i) => (
            <div
              key={i}
              className="glow-card border border-[#1e2530] bg-[#0d1117] p-8 rounded-sm relative overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-0 h-0 border-l-[64px] border-l-transparent border-t-[64px] border-t-[#00f5c4]/10" />
              </div>

              <span className="font-body text-xs text-[#8892a4] border border-[#1e2530] px-3 py-1 rounded-sm">
                {edu.period}
              </span>

              <h3 className="font-display font-bold text-lg text-[#e2e8f0] mt-4 mb-1">
                {edu.degree}
              </h3>
              <p className="font-display text-sm text-[#00f5c4] mb-4">
                {edu.institution}
              </p>
              <p className="font-body text-sm text-[#8892a4] leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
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
