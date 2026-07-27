import { EDUCATION } from '../data/education';
import SectionTitle from './SectionTitle';
import Timeline from './Timeline';

export default function Education() {
  const items = EDUCATION.map((e) => ({
    title: e.degree,
    subtitle: e.institute,
    period: e.period,
    description: e.description,
  }));

  return (
    <section id="education" className="section">
      <SectionTitle eyebrow="Education" title="Academic background" />
      <Timeline items={items} />
    </section>
  );
}
