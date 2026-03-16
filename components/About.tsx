export default function About() {
  return (
    <section className="relative z-20 bg-black px-6 py-24 md:px-20 border-t border-white/10">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
          <p className="text-white/60 text-base leading-relaxed mb-4">
            I&apos;m Aman, a 3rd year B.Tech student at IIT Kanpur in Material Science & Engineering,
            with a deep interest in systems programming, competitive programming, and quantitative finance.
          </p>
          <p className="text-white/60 text-base leading-relaxed mb-4">
            I secured a 9.9 SPI in my third semester, AIR 9401 in JEE Advanced 2023, and a perfect
            100 percentile in Physics in JEE Mains — driven by a love for analytical problem solving.
          </p>
          <p className="text-white/60 text-base leading-relaxed">
            Outside of code, I represent IIT Kanpur in Hockey and won the Institute Cricket Championship.
            I also serve as Secretary of Games & Sports for Hall 2.
          </p>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Codeforces', value: 'Peak 1582 · Specialist · 400+ problems' },
            { label: 'LeetCode', value: '300+ problems · Trees, Heaps, DP' },
            { label: 'National Rank', value: 'Rank 624 / 21,000+ in Codeforces contest' },
            { label: 'JEE Advanced', value: 'AIR 9401 / 250,000 candidates' },
            { label: 'CPI', value: '7.5 / 10 · IIT Kanpur' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-4 flex justify-between items-center"
            >
              <span className="text-white/40 text-sm">{item.label}</span>
              <span className="text-white text-sm font-medium text-right max-w-xs">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}