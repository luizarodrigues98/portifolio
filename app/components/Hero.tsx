import { data } from "../data";

export default function Hero() {
  return (
    <section
      id="sobre"
      className="min-h-screen flex items-center relative overflow-hidden pt-16"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00f5c4 1px, transparent 1px), linear-gradient(90deg, #00f5c4 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#00f5c4] rounded-full opacity-[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[#f000b8] rounded-full opacity-[0.05] blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="animate-fade-up delay-1">
          <span className="inline-block font-body text-sm text-[#00f5c4] tracking-[0.3em] uppercase mb-6 border border-[#00f5c4]/30 px-3 py-1 rounded-sm">
            Disponível para novas oportunidades
          </span>
        </div>

        <h1 className="font-display font-extrabold leading-none mb-6 animate-fade-up delay-2">
          <span className="block text-5xl md:text-7xl lg:text-8xl text-[#e2e8f0]">
            {data.name.split(" ")[0]}
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl neon-text">
            {data.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>

        <div className="animate-fade-up delay-3">
          <p className="font-body text-lg md:text-xl text-[#8892a4] max-w-2xl leading-relaxed mb-10">
            {data.bio}
          </p>
        </div>

        <div className="flex flex-wrap gap-4 animate-fade-up delay-4">
          <a
            href="#experiencias"
            className="group inline-flex items-center gap-2 bg-[#00f5c4] text-[#050810] px-6 py-3 font-display font-bold text-sm tracking-wider hover:bg-[#00f5c4]/90 transition-all duration-200"
          >
            Ver experiências
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 border border-[#1e2530] hover:border-[#00f5c4]/50 text-[#8892a4] hover:text-[#00f5c4] px-6 py-3 font-display font-bold text-sm tracking-wider transition-all duration-200"
          >
            Entrar em contato
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-10 mt-20 animate-fade-up delay-5">
          {[
            { value: "3+", label: "anos de experiência" },
            { value: "90%", label: "cobertura de testes" },
            { value: "3", label: "empresas de produto" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-display text-3xl font-extrabold neon-text">{s.value}</div>
              <div className="font-body text-xs text-[#8892a4] mt-1 tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
