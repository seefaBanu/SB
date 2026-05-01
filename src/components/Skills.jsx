import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    { category: 'Languages', items: ['Java', '.Net', 'C', 'C#', 'Go', 'Python', 'PHP'] },
    { category: 'Web Development', items: ['React', 'Node', 'Angular', 'Next.js', 'Spring Boot', 'Tailwind CSS', "HTML", "CSS"] },
    { category: 'AI & Data', items: ['AI Agents', 'MCP Servers', 'MySQL', 'MongoDB', 'MS SQL'] },
    { category: 'Tools & DevOps', items: ['AWS', 'Azure', 'Docker', 'Git', 'Jira'] }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-[var(--color-bg-secondary)] overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Expertise</h2>
                    <p className="text-[var(--color-text-secondary)]">A comprehensive toolset refined through years of practical application.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={skillGroup.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-xl font-bold mb-4 text-[var(--color-accent-hover)]">{skillGroup.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((item) => (
                                    <span key={item} className="px-3 py-1 bg-gray-100 rounded-lg text-sm font-medium text-gray-700">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Abstract Floating Elements */}
                <div className="relative h-32 mt-12 flex justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden">
                    {['Java', 'React', 'AI', 'AWS', 'Node'].map((text, i) => (
                        <motion.div
                            key={i}
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                            className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center font-bold text-gray-300"
                        >
                            {text}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
