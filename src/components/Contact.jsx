import { CONTACT_BLURB } from '../content';
import { Reveal } from './Reveal';
import { Section } from './Section';
import { SocialLinks } from './SocialLinks';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <Reveal>
        <p className="text-base text-slate-600 dark:text-slate-400">{CONTACT_BLURB}</p>
      </Reveal>
      <Reveal delay={100}>
        <SocialLinks className="mt-6" />
      </Reveal>
    </Section>
  );
}
