'use client';

type Project = { title: string; desc: string; tags: string[]; link: string; live?: string };

const projects: Project[] = [
  {
    title: 'HPC Stochastic Pricing Kernel',
    desc: 'High-performance option pricing library for European, American & Exotic options using Monte Carlo, COS, and LSMC in C++ exposed via pybind11.',
    tags: ['C++', 'Python', 'Pybind11', 'Quant Finance'],
    link: 'https://github.com/Amankumarsingh23/hpc-stochastic-pricing-kernel',
    live: 'https://hpc-stochastic-pricing-kernel.streamlit.app/',
  },
  {
    title: 'Deep Latent Alpha Inference',
    desc: 'Financial time series forecasting using LSTM, CNN, and hybrid CNN-LSTM with GADF image encodings and ResNet transfer learning.',
    tags: ['Python', 'Deep Learning', 'LSTM', 'Quant Finance'],
    link: 'https://github.com/Amankumarsingh23/deep-latent-alpha-inference',
    live: 'https://deep-latent-alpha-inference.streamlit.app/',
  },
  {
    title: 'MiniGit',
    desc: 'A lightweight version control system in C++ with SHA-based hashing, branching, merging, and conflict detection — built from scratch.',
    tags: ['C++', 'File Systems', 'Hashing', 'Systems'],
    link: 'https://github.com/Amankumarsingh23/mini-Git-Hub',
  },
  {
    title: 'HuffCompress',
    desc: 'Command-line lossless compression tool using Huffman Coding achieving up to 60% compression with custom bit-level file I/O.',
    tags: ['C++', 'DSA', 'Bit Manipulation', 'Algorithms'],
    link: 'https://github.com/Amankumarsingh23/HuffCompress',
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-black px-6 py-24 md:px-20">
      <h2 className="text-4xl font-bold text-white mb-4 text-center">
        Selected Work
      </h2>
      <p className="text-white/40 text-center mb-12 text-sm tracking-widest uppercase">
        Systems · Algorithms · Quantitative Finance
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {projects.map((p: Project) => (
          <div
            key={p.title}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-8 hover:border-white/30 hover:bg-white/10 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold text-white mb-2">{p.title}</h3>
            <p className="text-white/60 text-sm mb-4">{p.desc}</p>
            <div className="flex gap-2 flex-wrap mb-6">
              {p.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full border border-white/20 text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs px-4 py-2 rounded-full border border-white/30 text-white/70 hover:border-white hover:text-white transition-all duration-200"
              >
                GitHub →
              </a>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
                >
                  Live Demo →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}