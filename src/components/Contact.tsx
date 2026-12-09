import { useState, FormEvent } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import Section from '@/components/Section';
import { profile } from '@/data/portfolio';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ name, email, message }),
        }
      );
      if (!res.ok) throw new Error('Failed to send');
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setError("Couldn't send your message right now. Please try again, or reach me on GitHub or LinkedIn.");
    }
  };

  const inputClasses =
    'w-full rounded-xl border border-sky-200 bg-white px-4 py-3 text-navy placeholder:text-navy-muted/60 outline-none transition-all focus:border-sky-400 focus:ring-2 focus:ring-sky-200';

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build <span className="text-gradient-sky">something together</span>
        </>
      }
      subtitle="Have a project idea, an internship opportunity, or just want to say hi? My inbox is always open."
      className="bg-sky-50"
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="reveal lg:col-span-2 space-y-5">
          <div className="rounded-3xl border border-sky-100 bg-white p-7 shadow-card">
            <h3 className="font-display text-xl font-bold text-navy">Contact details</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-center gap-4">
                <span className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-500">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-navy-muted">Based in</p>
                  <p className="font-semibold text-navy">India</p>
                </div>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <span className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-500 transition-colors group-hover:bg-sky-400 group-hover:text-white">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-navy-muted">GitHub</p>
                    <p className="font-semibold text-navy group-hover:text-sky-600 transition-colors">@DarshanHNaik</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <span className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-500 transition-colors group-hover:bg-sky-400 group-hover:text-white">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm text-navy-muted">LinkedIn</p>
                    <p className="font-semibold text-navy group-hover:text-sky-600 transition-colors">darshanhnaik</p>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-sky-500">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-navy-muted">Prefer</p>
                  <p className="font-semibold text-navy">A quick message any time</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="reveal lg:col-span-3 rounded-3xl border border-sky-100 bg-white p-7 md:p-9 shadow-card [transition-delay:120ms]"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
                Your Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="johndoe@example.com"
                className={inputClasses}
              />
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Darshan, I'd love to talk about..."
              className={`${inputClasses} resize-none`}
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-400 px-8 py-3 font-semibold text-white shadow-lg shadow-sky-300/60 transition-all hover:bg-sky-500 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Send Message
              </>
            )}
          </button>
          {status === 'sent' && (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-sm font-medium text-sky-700">
              <CheckCircle2 className="h-4 w-4" /> Thanks for reaching out! I'll get back to you soon.
            </p>
          )}
          {status === 'error' && error && (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-sm font-medium text-navy">
              {error}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
