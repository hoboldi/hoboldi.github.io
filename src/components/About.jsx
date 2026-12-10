import { ABOUT } from '../content';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit about me">
      <Reveal>
        <p className="text-base leading-relaxed whitespace-pre-line text-slate-600 dark:text-slate-400">
          {ABOUT}
        </p>
      </Reveal>
    </Section>
  );
}
