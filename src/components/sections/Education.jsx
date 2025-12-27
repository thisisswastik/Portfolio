import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { education } from '../../data/content';

export default function Education() {
    return (
        <section id="education" className="py-20 md:py-32">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Education</h2>
                    <p className="section-subtitle">
                        My academic background
                    </p>
                </div>

                {/* Education Cards */}
                <div className="max-w-3xl mx-auto space-y-6">
                    {education.map((edu, index) => (
                        <div
                            key={edu.institution}
                            className="card p-6 md:p-8 card-hover"
                        >
                            <div className="flex flex-col sm:flex-row gap-6">
                                {/* Icon */}
                                <div className="p-4 rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-500 self-start">
                                    <GraduationCap className="w-8 h-8" />
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-primary-500 font-medium mb-4">
                                        {edu.institution}
                                    </p>

                                    {/* Meta Info */}
                                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-500 dark:text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {edu.duration}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {edu.location}
                                        </span>
                                    </div>

                                    {/* Specialization */}
                                    <div className="flex items-start gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                        <BookOpen className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
                                                Specialization
                                            </p>
                                            <p className="text-slate-700 dark:text-slate-300">
                                                {edu.specialization}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
