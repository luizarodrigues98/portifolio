import { data } from "../data";

const categoryColors: Record<string, string> = {
  Backend: "#00f5c4",
  Frontend: "#3b82f6",
  "Banco de Dados": "#f000b8",
  DevOps: "#f59e0b",
  Integrações: "#8b5cf6",
  Metodologias: "#10b981",
};

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-[#080c14] relative">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "radial-gradient(#00f5c4 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionLabel>Habilidades Técnicas</SectionLabel>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.skills.map((group) => {
            const color = categoryColors[group.category] ?? "#00f5c4";
            return (
              <div
                key={group.category}
                className="glow-card border border-[#1e2530] bg-[#0d1117] p-6 rounded-sm"
                style={{ "--hover-color": color } as React.CSSProperties}
              >
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                  />
                  <h3
                    className="font-display font-bold text-sm tracking-wider uppercase"
                    style={{ color }}
                  >
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-body text-xs text-[#8892a4] border border-[#1e2530] px-2 py-1 rounded-sm hover:border-current hover:text-current transition-colors duration-200"
                      style={{ "--tw-text-opacity": "1" } as React.CSSProperties}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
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
