import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../content';
import { Reveal } from './Reveal';
import { SocialLinks } from './SocialLinks';

const AVATAR =
  'glow-pulse mx-auto mb-6 h-32 w-32 rounded-full ring-4 ring-slate-100 sm:h-48 sm:w-48 md:h-64 md:w-64 dark:ring-slate-800';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pt-20 text-center"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <Reveal>
        {PROFILE.photo ? (
          <img
            src={PROFILE.photo}
            alt={`Portrait of ${PROFILE.name}`}
            className={`${AVATAR} object-cover`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`${AVATAR} gradient-bg flex items-center justify-center text-4xl font-semibold text-white sm:text-6xl md:text-7xl`}
          >
            {PROFILE.initials}
          </div>
        )}
      </Reveal>
      <Reveal delay={40}>
        <p className="mb-4 text-sm font-medium tracking-wide text-indigo-500 dark:text-indigo-400">
          Hi, I'm
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h1 className="gradient-text text-4xl font-semibold tracking-tight sm:text-6xl">
          {PROFILE.name}
        </h1>
      </Reveal>
      <Reveal delay={160}>
        <p className="mt-4 text-lg text-slate-600 sm:text-xl dark:text-slate-400">
          {PROFILE.headline}
        </p>
      </Reveal>
      <Reveal delay={200}>
        <p className="mx-auto mt-6 max-w-xl text-base text-slate-500 dark:text-slate-500">
          {PROFILE.tagline}
        </p>
      </Reveal>
      {PROFILE.quote && (
        <Reveal delay={240}>
          <p className="mx-auto mt-4 max-w-md font-serif text-lg text-indigo-500 italic sm:text-xl dark:text-indigo-400">
            &ldquo;{PROFILE.quote}&rdquo;
          </p>
        </Reveal>
      )}
      <Reveal delay={320}>
        <SocialLinks className="mt-8 justify-center" />
      </Reveal>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-10 animate-bounce text-slate-400 dark:text-slate-600"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
