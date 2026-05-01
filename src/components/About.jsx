import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Briefcase, GraduationCap, Building2 } from 'lucide-react';

const experiences = [
    {
        role: 'Software Engineer',
        company: 'CodeGen International (Pvt) Ltd',
        period: 'June 2025 - Present',
        description: 'Working on TravelBox application. Developed Commission Rule feature, performed remote debugging, and test automation for MCP Server. Tech stack: Angular, Swing UI, REST API, SOAP, MCP Server, AI Agents, Next JS.'
    },
    {
        role: 'Software Engineering Intern',
        company: 'WSO2',
        period: 'Jan 2024 - July 2024',
        description: 'Developed service-level (M2M) scope support for Choreo STS. Improved Backend Code Coverage by 15%. Tech stack: Java, Ballerina, MS SQL, React, Docker.'
    },
    {
        role: 'Frontend Developer',
        company: 'Zynovatex',
        period: 'July 2023 - Nov 2023',
        description: 'Coded using React Js to develop features for mobile and desktop platforms. Crafted SEO strategy and intuitive interfaces.'
    }
];

const education = [
    {
        degree: 'BSc (Hons) in Information Technology',
        school: 'University of Moratuwa',
        details: 'CGPA - 3.68 & Dean\'s List in L1S1, L1S2, L2S1'
    },
    {
        degree: 'G.C.E. Advanced Level',
        school: 'Ak/Muslim Centre College',
        details: 'Biological Science Stream | Results : ABC'
    }
]

export default function About() {
    return (
        <section id="about" className="py-24 bg-[var(--color-bg-secondary)] relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
                    <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                        Software Engineer | AI Agent Developer | Full Stack Developer | Photographer
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column: Profile & Education */}
                    <div className="flex flex-col gap-8">
                        {/* Profile Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass p-8 rounded-3xl"
                        >
                            <div className="w-24 h-24 rounded-full mb-6 mx-auto md:mx-0 overflow-hidden">
                                <img
                                    src="/images/profile.png"
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Who I am</h3>
                            <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                                Dedicated Software Engineer with 3 years of experience in designing, developing, and optimizing software solutions. Skilled
                                in analyzing requirements, solving complex problems, and delivering reliable results. Strong team player with a focus on collaboration, efficiency, and continuous improvement.
                                Committed to learning and applying innovative approaches to enhance product quality and performance.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white rounded-2xl shadow-sm">
                                    <Code className="text-[var(--color-accent-hover)] mb-2" />
                                    <h4 className="font-bold">Full Stack</h4>
                                    <p className="text-sm text-gray-500">React, Angular, Java</p>
                                </div>
                                <div className="p-4 bg-white rounded-2xl shadow-sm">
                                    <Briefcase className="text-[var(--color-accent-hover)] mb-2" />
                                    <h4 className="font-bold">AI & IAM</h4>
                                    <p className="text-sm text-gray-500">MCP Servers, Auth0</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Education Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="glass p-8 rounded-3xl"
                        >
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <GraduationCap className="text-[var(--color-accent-hover)]" /> Education
                            </h3>
                            <div className="space-y-6">
                                {education.map((edu, index) => (
                                    <div key={index} className="relative pl-6 border-l-2 border-gray-200">
                                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-[var(--color-accent)]" />
                                        <h4 className="font-bold text-lg leading-none mb-1">{edu.degree}</h4>
                                        <p className="text-gray-800 font-medium mb-1">{edu.school}</p>
                                        <p className="text-sm text-gray-500">{edu.details}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Experience Timeline */}
                    <div className="space-y-8 lg:pl-8">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Building2 className="text-[var(--color-accent-hover)]" /> Work Experience
                        </h3>
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="flex gap-4 group"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm z-10 group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors duration-300">
                                        <Briefcase size={18} />
                                    </div>
                                    {index !== experiences.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
                                </div>
                                <div className="pb-8">
                                    <span className="text-sm text-[var(--color-accent-hover)] font-semibold tracking-wide">
                                        {exp.period}
                                    </span>
                                    <h3 className="text-xl font-bold mt-1">{exp.role}</h3>
                                    <p className="text-gray-600 mb-2 font-medium">{exp.company}</p>
                                    <p className="text-gray-500 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
