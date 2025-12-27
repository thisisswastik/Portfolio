import { Github, ExternalLink, Sparkles } from 'lucide-react';
import { projects } from '../../data/content';

export default function Projects() {
    return (
        <section id="projects" className="py-20 md:py-32">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-subtitle">
                        Some of my recent work
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={project.title}
                            className="card p-6 card-hover flex flex-col h-full"
                        >
                            {/* Project Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                <div className="flex items-center gap-2">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 text-slate-500 hover:text-primary-500 transition-colors"
                                            aria-label="View on GitHub"
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                    )}
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 text-slate-500 hover:text-primary-500 transition-colors"
                                            aria-label="View live demo"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Project Title */}
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                                {project.title}
                            </h3>

                            {/* Project Description */}
                            <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">
                                {project.description}
                            </p>

                            {/* Impact */}
                            <div className="mb-4 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/30">
                                <p className="text-sm text-green-700 dark:text-green-400">
                                    <span className="font-medium">Impact:</span> {project.impact}
                                </p>
                            </div>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="skill-badge text-xs"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
