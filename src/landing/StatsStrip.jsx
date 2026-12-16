import React from 'react';
import CountUp from './CountUp';
import Reveal from './Reveal';

const STATS = [
  { end: 4, pad: 2, suffix: '', label: 'EPUB editions' },
  { end: 10, pad: 2, suffix: '', label: 'Structural checks' },
  { end: 100, pad: 2, suffix: '%', label: 'Local processing' },
  { end: 0, pad: 2, suffix: '', label: 'Cloud uploads or telemetry' },
];

export default function StatsStrip() {
  return (
    <section className="stats" aria-label="Studio at a glance">
      <div className="stats-inner">
        {STATS.map((stat, index) => (
          <Reveal key={stat.label} className="stat" delay={index * 70}>
            <div className="stat-num">
              <CountUp end={stat.end} pad={stat.pad} suffix={stat.suffix} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
