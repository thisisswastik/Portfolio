import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';
import { personalInfo, socialLinks } from '../../data/content';

export default function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Get In Touch</h2>
                    <p className="section-subtitle">
                        Let's connect and discuss opportunities
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    {/* Contact Card */}
                    <div className="card p-8 md:p-10 text-center">
                        {/* Intro */}
                        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                            I'm currently open to internship opportunities and collaborations.
                            Feel free to reach out if you'd like to work together or just say hello!
                        </p>

                        {/* Email Button */}
                        <a
                            href={socialLinks.email}
                            className="btn-primary inline-flex items-center gap-2 mb-8"
                        >
                            <Mail className="w-5 h-5" />
                            Say Hello
                        </a>

                        {/* Divider */}
                        <div className="flex items-center gap-4 mb-8">
                            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                            <span className="text-slate-400 dark:text-slate-500 text-sm">or connect via</span>
                            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center justify-center gap-4">
                            <a
                                href={socialLinks.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                            >
                                <Github className="w-5 h-5" />
                                <span className="font-medium">GitHub</span>
                            </a>
                            <a
                                href={socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                            >
                                <Linkedin className="w-5 h-5" />
                                <span className="font-medium">LinkedIn</span>
                            </a>
                        </div>

                        {/* Location */}
                        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700">
                            <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
                                <MapPin className="w-4 h-4" />
                                <span>{personalInfo.location}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
