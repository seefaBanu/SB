import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Linkedin, Github, Phone, FileText } from 'lucide-react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-[var(--color-bg)] relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass rounded-[40px] p-8 md:p-12 shadow-2xl overflow-hidden relative"
                >
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--color-accent)] rounded-full blur-[80px] opacity-20" />
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-100 rounded-full blur-[80px] opacity-30" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Let's work together.</h2>
                            <p className="text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                                I'm currently available for freelance work or full-time opportunities.
                                If you have a project that needs some creative injection, then that's where I come in!
                            </p>

                            <div className="flex flex-col gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--color-accent-hover)]">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">Email</p>
                                        <a href="mailto:seefabanugafoor@gmail.com" className="font-semibold hover:text-[var(--color-accent-hover)] transition-colors">seefabanugafoor@gmail.com</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--color-accent-hover)]">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">Phone</p>
                                        <a href="tel:+94783469882" className="font-semibold hover:text-[var(--color-accent-hover)] transition-colors">+94 78 346 9882</a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-[var(--color-accent-hover)]">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">Location</p>
                                        <p className="font-semibold">Dehiwala, Sri Lanka</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex gap-4">
                                <a href="https://github.com/seefaBanu" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-[var(--color-accent)] hover:scale-110 transition-all duration-300">
                                    <Github size={18} />
                                </a>
                                <a href="https://linkedin.com/in/seefa-banu" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:bg-[var(--color-accent)] hover:scale-110 transition-all duration-300">
                                    <Linkedin size={18} />
                                </a>
                                <a href="https://medium.com/@seefabanu" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-[var(--color-accent)] hover:scale-110 transition-all duration-300">
                                    <FileText size={18} />
                                </a>
                            </div>
                        </div>

                        <form className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold ml-1">Name</label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full p-4 rounded-xl bg-white/50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 transition-all placeholder:text-gray-400"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold ml-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full p-4 rounded-xl bg-white/50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 transition-all placeholder:text-gray-400"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold ml-1">Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell me about your project..."
                                    className="w-full p-4 rounded-xl bg-white/50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 transition-all placeholder:text-gray-400 resize-none"
                                />
                            </div>

                            <button className="mt-2 w-full py-4 rounded-xl bg-black text-white font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-black/10">
                                Send Message
                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
