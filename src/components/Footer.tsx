import { Github, Linkedin, Heart } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-sky-100 bg-white">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <a href="#home" className="font-display font-extrabold text-lg">
          <span className="text-gradient-sky">{profile.name.split(' ')[0]}</span>
          <span className="text-navy">.dev</span>
        </a>
        <p className="flex items-center gap-1.5 text-sm text-navy-muted text-center">
          Crafted with <Heart className="h-4 w-4 text-sky-400 fill-sky-400" /> by {profile.name} · {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-full border border-sky-200 p-2.5 text-navy-soft transition-all hover:text-sky-600 hover:border-sky-400 hover:-translate-y-0.5"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-full border border-sky-200 p-2.5 text-navy-soft transition-all hover:text-sky-600 hover:border-sky-400 hover:-translate-y-0.5"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
