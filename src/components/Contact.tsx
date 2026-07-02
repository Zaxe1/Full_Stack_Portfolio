import { useState } from 'react';
import { Mail, Phone, Send, MessageCircle, Terminal, CheckCircle } from 'lucide-react';

const contactChannels = [
  {
    icon: Mail,
    label: 'Gmail',
    value: 'vilyzane@gmail.com',
    href: 'mailto:vilyzane@gmail.com',
    color: 'blue' as const,
    hint: 'Drop me an email',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '09443057952',
    href: 'tel:09443057952',
    color: 'pink' as const,
    hint: 'Give me a call',
  },
  {
    icon: MessageCircle,
    label: 'Telegram',
    value: '@Ywu_Feng',
    href: 'https://t.me/Ywu_Feng',
    color: 'yellow' as const,
    hint: 'Message on Telegram',
  },
];

const colorMap = {
  blue: {
    border: 'border-cyber-blue/30 hover:border-cyber-blue/60',
    icon: 'text-cyber-blue bg-cyber-blue/10 border-cyber-blue/30',
    text: 'text-cyber-blue',
    shadow: 'hover:shadow-neon-blue',
    dot: 'bg-cyber-blue',
    bar: 'bg-gradient-to-r from-cyber-blue to-cyber-pink',
  },
  pink: {
    border: 'border-cyber-pink/30 hover:border-cyber-pink/60',
    icon: 'text-cyber-pink bg-cyber-pink/10 border-cyber-pink/30',
    text: 'text-cyber-pink',
    shadow: 'hover:shadow-neon-pink',
    dot: 'bg-cyber-pink',
    bar: 'bg-gradient-to-r from-cyber-pink to-cyber-yellow',
  },
  yellow: {
    border: 'border-cyber-yellow/30 hover:border-cyber-yellow/60',
    icon: 'text-cyber-yellow bg-cyber-yellow/10 border-cyber-yellow/30',
    text: 'text-cyber-yellow',
    shadow: 'hover:shadow-neon-yellow',
    dot: 'bg-cyber-yellow',
    bar: 'bg-gradient-to-r from-cyber-yellow to-cyber-blue',
  },
};

function ContactCard({ channel }: { channel: typeof contactChannels[0] }) {
  const c = colorMap[channel.color];
  return (
    <a
      href={channel.href}
      target={channel.href.startsWith('http') ? '_blank' : undefined}
      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className={`group relative glass border ${c.border} ${c.shadow} clip-corner p-6 transition-all duration-300 flex items-center gap-4`}
    >
      {/* Corner accent */}
      <div className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 ${c.border.split(' ')[0]} opacity-50`} />
      <div className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 ${c.border.split(' ')[0]} opacity-50`} />

      <div className={`w-12 h-12 border flex-shrink-0 flex items-center justify-center clip-corner-sm ${c.icon} transition-all duration-300 group-hover:scale-110`}>
        <channel.icon size={22} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs text-gray-500 tracking-widest mb-0.5">{channel.hint}</p>
        <p className={`font-display text-sm font-bold tracking-wider ${c.text}`}>{channel.label}</p>
        <p className="font-mono text-sm text-gray-300 truncate mt-0.5">{channel.value}</p>
      </div>

      <Send
        size={16}
        className={`flex-shrink-0 ${c.text} opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1`}
      />
    </a>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setForm({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-28 cyber-grid-bg">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyber-pink/20 to-transparent" />

      {/* Ambient glows */}
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-cyber-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-cyber-pink/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-mono text-cyber-blue/60 text-sm tracking-widest mb-2">
            <span className="text-cyber-pink/60">{'<'}</span>CONTACT<span className="text-cyber-pink/60">{' />'}</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight">
            LET&apos;S{' '}
            <span className="text-cyber-pink text-glow-pink">CONNECT</span>
          </h2>
          <p className="mt-4 font-sans text-gray-400 max-w-lg mx-auto">
            Have a project in mind? Ready to collaborate? Reach out through any channel below.
          </p>
          <div className="mt-4 mx-auto w-24 h-0.5 bg-gradient-to-r from-cyber-pink via-cyber-blue to-cyber-yellow" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side — channels + terminal */}
          <div className="space-y-6">
            {/* Contact channels */}
            <div className="space-y-3">
              {contactChannels.map((ch) => (
                <ContactCard key={ch.label} channel={ch} />
              ))}
            </div>

            {/* Terminal block */}
            <div className="glass border border-cyber-blue/20 clip-corner overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 border-b border-cyber-blue/10 bg-cyber-dark/40">
                <Terminal size={14} className="text-cyber-blue/60" />
                <span className="font-mono text-xs text-gray-500">terminal.sh</span>
                <div className="ml-auto flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-pink/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-yellow/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-cyber-blue/60" />
                </div>
              </div>
              <div className="p-4 font-mono text-xs space-y-1 text-gray-400">
                <p><span className="text-cyber-blue">$</span> whoami</p>
                <p className="text-green-400">zaxe — full_stack_developer</p>
                <p className="mt-2"><span className="text-cyber-blue">$</span> status</p>
                <p className="text-green-400">{'>'} available_for_work: <span className="text-cyber-yellow">true</span></p>
                <p className="text-green-400">{'>'} response_time: <span className="text-cyber-yellow">"&lt; 24h"</span></p>
                <p className="text-green-400">{'>'} coffee_powered: <span className="text-cyber-yellow">true</span></p>
                <p className="mt-2"><span className="text-cyber-blue">$</span> <span className="typing-cursor text-cyber-blue" /></p>
              </div>
            </div>
          </div>

          {/* Right side — contact form */}
          <div className="relative glass border border-cyber-pink/20 clip-corner p-8 hover:border-cyber-pink/40 transition-all duration-300">
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyber-pink/40 to-transparent" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyber-pink/40" />

            <div className="mb-6">
              <h3 className="font-display text-xl font-bold tracking-wider text-cyber-pink">SEND A MESSAGE</h3>
              <p className="font-mono text-xs text-gray-500 mt-1 tracking-wide">Fields marked with * are required</p>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <CheckCircle size={48} className="text-cyber-blue text-glow-blue" />
                <p className="font-display text-lg font-bold text-cyber-blue text-glow-blue tracking-widest">MESSAGE SENT!</p>
                <p className="font-mono text-sm text-gray-400 text-center">Thanks for reaching out. I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-xs text-gray-500 tracking-widest block mb-1.5">
                      NAME <span className="text-cyber-pink">*</span>
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-cyber-dark/60 border border-cyber-blue/20 focus:border-cyber-blue/60 text-gray-200 font-mono text-sm px-3 py-2.5 outline-none transition-all duration-300 clip-corner-sm placeholder-gray-600 focus:shadow-neon-blue"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-gray-500 tracking-widest block mb-1.5">
                      EMAIL <span className="text-cyber-pink">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-cyber-dark/60 border border-cyber-blue/20 focus:border-cyber-blue/60 text-gray-200 font-mono text-sm px-3 py-2.5 outline-none transition-all duration-300 clip-corner-sm placeholder-gray-600 focus:shadow-neon-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-gray-500 tracking-widest block mb-1.5">
                    MESSAGE <span className="text-cyber-pink">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full bg-cyber-dark/60 border border-cyber-blue/20 focus:border-cyber-blue/60 text-gray-200 font-mono text-sm px-3 py-2.5 outline-none transition-all duration-300 clip-corner-sm placeholder-gray-600 focus:shadow-neon-blue resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full relative group font-display text-sm font-bold tracking-widest py-3 bg-cyber-pink text-white clip-corner hover:shadow-neon-pink-lg transition-all duration-300 overflow-hidden disabled:opacity-60"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        SEND MESSAGE
                      </>
                    )}
                  </span>
                  <span className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
