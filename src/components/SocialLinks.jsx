import { Mail } from 'lucide-react';
import { SOCIALS } from '../content';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const LINKS = [
  { href: SOCIALS.github, label: 'GitHub', icon: GithubIcon },
  { href: SOCIALS.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
  { href: SOCIALS.email && `mailto:${SOCIALS.email}`, label: 'Email', icon: Mail },
].filter((link) => link.href);

export function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {LINKS.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="rounded-full border border-slate-200 p-3 text-slate-600 transition-colors hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-800 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
