import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X, Code2, Layers } from 'lucide-react';

const projects = [
    {
        title: 'MCP Server in Chat Agent',
        category: 'AI/ML',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop', // Abstract AI image
        description: 'Test automation framework for MCP Server using GPT models. Automates verification of expected vs actual outputs with performance scoring.',
        techStack: ['MCP', 'Python', 'GPT', 'MongoDB'],
        link: '#', // Add actual link if available, else '#'
        repo: 'https://github.com/seefaBanu'
    },
    {
        title: 'AI Generated Code Detection',
        category: 'AI/ML',
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop', // Code image
        description: 'Transformer-based model to distinguish between AI-generated and human-written code. Trained on 70,000 annotated code snippets.',
        techStack: ['Code T5+', 'NLP', 'Python', 'Firebase'],
        link: '#',
        repo: 'https://github.com/seefaBanu'
    },
    {
        title: 'DonorLoop',
        category: 'Web App',
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop', // Medical/Community image
        description: 'Streamlining blood donation by connecting donors and banks. Features secure auth, real-time notifications, and blood demand forecasting.',
        techStack: ['React', 'Spring Boot', 'MySQL', 'AWS', 'Asgardeo'],
        link: '#',
        repo: 'https://github.com/seefaBanu'
    },
    {
        title: 'Support Service Level Scopes',
        category: 'Backend',
        image: 'https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=2070&auto=format&fit=crop', // Server/Backend image
        description: 'Authorization feature for WSO2 Choreo STS using client credentials flow. Implemented role-to-application mapping with Ballerina.',
        techStack: ['Java', 'Ballerina', 'React', 'MSSQL'],
        link: '#',
        repo: 'https://github.com/seefaBanu'
    },
    {
        title: 'BuylT Microservices',
        category: 'Backend',
        image: '/images/Buyit.png',
        description: 'E-commerce operations built with Springboot Microservices. Includes Inventory, Customer, and Order Management with Spring Security and Spring Cloud Gateway.',
        techStack: ['Spring Boot', 'Docker', 'Spring Security', 'Spring Cloud'],
        link: '#',
        repo: 'https://github.com/seefaBanu'
    },
    {
        title: 'Tracko',
        category: 'Web App',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop', // Dashboard image
        description: 'Employee performance monitoring system with Agile sprint boards, story point tracking, and real-time visualizations.',
        techStack: ['React', 'Spring Boot', 'MySQL', 'JWT', 'Material UI'],
        link: '#',
        repo: 'https://github.com/seefaBanu'
    }
];

const categories = ['All', 'AI/ML', 'Web App', 'Backend'];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = projects.filter(project =>
        activeCategory === 'All' || project.category === activeCategory
    );

    return (
        <section id="projects" className="py-24 bg-[var(--color-bg)] transition-colors duration-300 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Selected Work</h2>
                        <p className="text-[var(--color-text-secondary)] max-w-xl">
                            A selection of projects ranging from AI research to scalable microservices and web applications.
                        </p>
                    </div>
                    <a href="https://github.com/seefaBanu" target="_blank" rel="noreferrer" className="font-medium hover:text-[var(--color-accent-hover)] transition-colors flex items-center gap-2">
                        View Github <Github size={18} />
                    </a>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-8 mb-12 overflow-x-auto pb-4 no-scrollbar">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`relative text-lg font-medium transition-colors whitespace-nowrap ${activeCategory === category ? 'text-black' : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {category}
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[var(--color-accent)]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.title}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                onClick={() => setSelectedProject(project)}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden rounded-3xl h-[300px] mb-6 shadow-lg bg-gray-100">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors z-10" />
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <div className="absolute top-4 right-4 z-20 w-12 h-12 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        <ExternalLink size={20} className="text-black" />
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[var(--color-accent-hover)] font-semibold text-sm mb-2">{project.category}</p>
                                    <h3 className="text-2xl font-bold mb-2 group-hover:text-[var(--color-accent-hover)] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-[var(--color-text-secondary)] line-clamp-2">
                                        {project.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Project details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            layoutId={`project-card-${selectedProject.title}`}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-[var(--color-bg)] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] shadow-2xl z-10 flex flex-col md:flex-row overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black rounded-full text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            {/* Left: Image */}
                            <div className="w-full md:w-1/2 h-[300px] md:h-auto relative">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                                <div className="absolute bottom-6 left-6 md:hidden text-white">
                                    <p className="text-[var(--color-accent)] font-semibold text-sm mb-1">{selectedProject.category}</p>
                                    <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
                                </div>
                            </div>

                            {/* Right: Content */}
                            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col">
                                <div className="hidden md:block mb-6">
                                    <p className="text-[var(--color-accent-hover)] font-semibold text-sm mb-2 uppercase tracking-wider">{selectedProject.category}</p>
                                    <h3 className="text-3xl md:text-4xl font-bold mb-2">{selectedProject.title}</h3>
                                </div>

                                <div className="space-y-6 flex-grow">
                                    <div>
                                        <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                                            <Layers size={18} className="text-gray-400" /> Description
                                        </h4>
                                        <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg">
                                            {selectedProject.description}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                                            <Code2 size={18} className="text-gray-400" /> Tech Stack
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedProject.techStack.map(tech => (
                                                <span key={tech} className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-medium text-gray-700 border border-gray-200">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 pt-6 border-t border-gray-100 flex gap-4">
                                    {selectedProject.repo && (
                                        <a
                                            href={selectedProject.repo}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 py-3 px-6 rounded-xl bg-black text-white font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors group"
                                        >
                                            <Github size={18} />
                                            View Code
                                        </a>
                                    )}
                                    {selectedProject.link && selectedProject.link !== '#' && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex-1 py-3 px-6 rounded-xl border border-gray-200 text-black font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
                                        >
                                            <ExternalLink size={18} />
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
