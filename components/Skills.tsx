const skillGroups = [
  {
    category: 'Languages',
    skills: ['C++', 'C', 'Python', 'Java', 'SQL', 'LaTeX'],
  },
  {
    category: 'CS Fundamentals',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'Memory Management', 'OS Concepts'],
  },
  {
    category: 'Quant & ML',
    skills: ['Time Series', 'Deep Learning', 'LSTM', 'CNN', 'Monte Carlo', 'Stochastic Modeling'],
  },
  {
    category: 'Data Engineering',
    skills: ['BigQuery', 'PySpark', 'GCP', 'ETL Pipelines', 'GitHub Actions'],
  },
  {
    category: 'Libraries',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'OpenCV', 'STL', 'pybind11'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux CLI', 'Docker basics'],
  },
];

export default function Skills() {
  return (
    <section className="relative z-20 bg-black px-6 py-24 md:px-20 border-t border-white/10">
      <h2 className="text-4xl font-bold text-white mb-4 text-center">Skills</h2>
      <p className="text-white/40 text-center mb-12 text-sm tracking-widest uppercase">
        Tools & Technologies
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
          >
            <h3 className="text-white font-semibold mb-4 text-sm tracking-widest uppercase">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-3 py-1 rounded-full border border-white/20 text-white/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}