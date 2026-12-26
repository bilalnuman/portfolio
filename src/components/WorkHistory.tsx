import { WORK_HISTORY } from '../data/portfolio';

export default function WorkHistory() {
  return (
    <section id="experience" className="py-24 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="fade-up mb-14">
          <p className="font-mono text-teal text-sm mb-3 tracking-widest">//&nbsp;04. experience</p>
          <h2 className="text-4xl font-bold text-text">Work history</h2>
        </div>

        <div className="fade-up relative pl-12 space-y-10 max-w-3xl">
          <div className="timeline-line" />

          {WORK_HISTORY.map((item, idx) => {
            const isFirst = idx === 0;
            const dotColor = isFirst ? '#00D4AA' : idx === 1 ? '#F5A623' : '#6B7A99';

            return (
              <div key={`${item.company}-${item.from}`} className="relative">
                <div
                  className="absolute -left-[40px] top-1 w-9 h-9 rounded-full bg-card flex items-center justify-center border"
                  style={{ borderColor: isFirst ? 'rgba(0, 212, 170, 0.4)' : '#1E2A3E' }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: dotColor }}
                  />
                </div>

                <div className="bg-card border border-border rounded-xl p-6 card-glow transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-text">{item.jobTitle}</h3>
                      <p className="text-teal text-sm font-mono">
                        {item.company} <span className="text-muted">· {item.city}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.to.toLowerCase() === 'present' && (
                        <span className="tag tag-teal">Current</span>
                      )}
                      <span className="text-xs font-mono text-muted tabular-nums">
                        {item.from} – {item.to}
                      </span>
                    </div>
                  </div>

                  <p className="text-sub text-sm leading-relaxed mb-4">{item.history}</p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="skill-badge first-letter-uppercase">
                        {tag.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
