import { MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo, education, experience } from '../../data/content';

export default function About() {
    const currentRole = experience[0];
    const currentEducation = education[0];

    return (
        <section id="about" className="py-20 md:py-32">
            <div className="section-container">
                <div className="max-w-4xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="section-title">About Me</h2>
                        <p className="section-subtitle">Get to know me better</p>
                    </div>

                    {/* Content */}
                    <div className="card p-8 md:p-10">
                        {/* Summary */}
                        <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
                            {personalInfo.summary}
                        </p>

                        {/* Quick Info */}
                        <div className="grid sm:grid-cols-3 gap-6">
                            {/* Location */}
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                        Location
                                    </p>
                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                        {personalInfo.location}
                                    </p>
                                </div>
                            </div>

                            {/* Current Role */}
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                                    <Briefcase className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                        Current Role
                                    </p>
                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                        {currentRole.role}
                                    </p>
                                </div>
                            </div>

                            {/* Education */}
                            <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                                <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                        Education
                                    </p>
                                    <p className="font-medium text-slate-900 dark:text-white text-sm">
                                        B.Tech AI & DS
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
