import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, socialLinks } from '../../data/content';

export default function Hero() {
    const scrollToAbout = () => {
        document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="min-h-screen flex items-center justify-center relative pt-16">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-transparent to-transparent dark:from-primary-950/20 dark:via-transparent" />

            {/* Decorative elements */}
            <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary-400/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />

            <div className="section-container relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Greeting */}
                    <p className="text-primary-500 dark:text-primary-400 font-medium mb-4 animate-fade-in">
                        Hello, I'm
                    </p>

                    {/* Name */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6">
                        {personalInfo.name}
                    </h1>

                    {/* Headline */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold gradient-text mb-4">
                        {personalInfo.headline}
                    </h2>

                    {/* Tagline */}
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                        {personalInfo.tagline}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                        <a
                            href="#projects"
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="btn-primary"
                        >
                            View My Work
                        </a>
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="btn-secondary"
                        >
                            Get In Touch
                        </a>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-4 mb-16">
                        <a
                            href={socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:-translate-y-1 transition-all"
                            aria-label="GitHub"
                        >
                            <Github className="w-6 h-6" />
                        </a>
                        <a
                            href={socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:-translate-y-1 transition-all"
                            aria-label="LinkedIn"
                        >
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a
                            href={socialLinks.email}
                            className="p-3 rounded-xl bg-white dark:bg-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50 text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 hover:-translate-y-1 transition-all"
                            aria-label="Email"
                        >
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>

                    {/* Scroll Indicator */}
                    <button
                        onClick={scrollToAbout}
                        className="animate-bounce text-slate-400 dark:text-slate-600 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                        aria-label="Scroll to about section"
                    >
                        <ArrowDown className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
}
