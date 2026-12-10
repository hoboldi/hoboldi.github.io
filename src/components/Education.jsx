import { EDUCATION } from '../content';
import { Section } from './Section';
import { Timeline } from './Timeline';

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I studied">
      <Timeline items={EDUCATION} />
    </Section>
  );
}
