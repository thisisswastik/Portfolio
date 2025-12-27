import { skills } from '../../data/content';

// Color mapping for skill categories
const categoryColors = {
    "Programming Languages": "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
    "Frameworks & Libraries": "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
    "ML / AI Tools": "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
    "Computer Vision": "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
    "Databases": "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",
    "Cloud & DevOps": "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800",
    "Other Skills": "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
};

export default function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32 bg-slate-100/50 dark:bg-slate-800/20">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Skills & Technologies</h2>
                    <p className="section-subtitle">
                        Technologies I work with
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(skills).map(([category, skillList]) => (
                        <div
                            key={category}
                            className="card p-6 card-hover"
                        >
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skillList.map((skill) => (
                                    <span
                                        key={skill}
                                        className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-transform hover:scale-105 ${categoryColors[category] || categoryColors["Other Skills"]
                                            }`}
                                    >
                                        {skill}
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
