import { Building2, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { experience } from '../../data/content';

export default function Experience() {
    return (
        <section id="experience" className="py-20 md:py-32 bg-slate-100/50 dark:bg-slate-800/20">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Experience</h2>
                    <p className="section-subtitle">
                        My professional journey
                    </p>
                </div>

                {/* Experience Cards */}
                <div className="max-w-4xl mx-auto space-y-6">
                    {experience.map((exp, index) => (
                        <div
                            key={exp.company}
                            className="card p-6 md:p-8"
                        >
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                                            {exp.role}
                                        </h3>
                                        <p className="text-primary-500 font-medium">{exp.company}</p>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" />
                                        {exp.duration}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        {exp.location}
                                    </span>
                                </div>
                            </div>

                            {/* Responsibilities */}
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">
                                    Responsibilities
                                </h4>
                                <ul className="space-y-2">
                                    {exp.responsibilities.map((resp, i) => (
                                        <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                                            <span className="text-primary-500 mt-1.5">•</span>
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Achievements */}
                            <div>
                                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-3">
                                    Key Achievements
                                </h4>
                                <ul className="space-y-2">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                            <span className="text-slate-700 dark:text-slate-300">{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
