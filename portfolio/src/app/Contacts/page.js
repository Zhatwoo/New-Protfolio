'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, XCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (status.type) {
      setStatus({ type: null, message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus({
        type: 'success',
        message: 'Thank you for your message! I will get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Contact Form Error:', error);
      setStatus({
        type: 'error',
        message: error.message || 'Failed to send message. Please try again later or contact me directly.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="bg-[#0a0a0a] text-[#eaeaea] min-h-screen">
      <section className="min-h-[50vh] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] border-4 border-white/10 rounded-full" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-20 sm:py-32 text-center">
          <div className="inline-block px-5 py-2 border-2 border-white bg-white text-black font-black text-xs uppercase tracking-widest mb-8">
            Get In Touch
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-8">
            Let&apos;s Work Together
          </h1>

          <p className="text-lg sm:text-xl text-[#a0a0a0] leading-relaxed max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
            Send me a message and I&apos;ll respond as soon as possible.
          </p>
        </div>
      </section>

      <section className="py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-white/10 bg-transparent rounded-none text-white focus:border-white transition-colors outline-none resize-none"
                    placeholder="Tell me about your project or just say hello..."
                  />
                </div>

                {status.type && (
                  <div
                    className={`p-4 rounded-none border-2 flex items-start gap-3 ${
                      status.type === 'success'
                        ? 'border-white bg-white/10 text-white'
                        : 'border-[#ff4d4d] bg-[#ff4d4d]/10 text-white'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm font-bold">{status.message}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-black text-sm uppercase tracking-widest border-2 border-black hover:bg-[#b0b0b0] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
                Contact Information
              </h2>
              <p className="text-[#a0a0a0] leading-relaxed mb-8">
                Feel free to reach out through any of these channels. I&apos;m always open to
                discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Mail className="w-5 h-5 text-white" />
                </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Email</h3>
                    <a
                      href="mailto:ndelatorre0525@gmail.com"
                      className="text-[#a0a0a0] hover:text-white transition-colors"
                    >
                      ndelatorre0525@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                    <Phone className="w-5 h-5 text-white" />
                </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Phone</h3>
                    <a
                      href="tel:+639916957681"
                      className="text-[#a0a0a0] hover:text-white transition-colors"
                    >
                      09916957681 / 09457738411
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-l-4 border-white pl-4">
                <div className="w-10 h-10 bg-[#0a0a0a] text-white rounded-none flex items-center justify-center flex-shrink-0 border border-white/10">
                    <MapPin className="w-5 h-5 text-white" />
                </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-widest">Location</h3>
                    <p className="text-[#a0a0a0]">
                      Turo, Bocaue, Bulacan
                      <br />
                      Available for remote work worldwide
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="text-lg font-bold text-white mb-4 uppercase tracking-widest">Follow Me</h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/Zhatwoo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border-2 border-white rounded-none flex items-center justify-center bg-[#0a0a0a] hover:bg-white hover:text-black transition-colors duration-300"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/neo-dela-torre-a98a28396/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border-2 border-white rounded-none flex items-center justify-center bg-[#0a0a0a] hover:bg-white hover:text-black transition-colors duration-300"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/neo.delatorre.12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border-2 border-white rounded-none flex items-center justify-center bg-[#0a0a0a] hover:bg-white hover:text-black transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
