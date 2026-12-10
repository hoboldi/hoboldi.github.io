import { EXPERIENCE } from '../content';
import { Section } from './Section';
import { Timeline } from './Timeline';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <Timeline items={EXPERIENCE} />
    </Section>
  );
}
