import { Trophy, Award, Medal } from 'lucide-react';
import { achievements } from '../../data/content';

// Icon mapping
const iconMap = {
    trophy: Trophy,
    award: Award,
    medal: Medal,
};

export default function Achievements() {
    if (!achievements || achievements.length === 0) {
        return null;
    }

    return (
        <section id="achievements" className="py-20 md:py-32 bg-slate-100/50 dark:bg-slate-800/20">
            <div className="section-container">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="section-title">Achievements</h2>
                    <p className="section-subtitle">
                        Recognition and accomplishments
                    </p>
                </div>

                {/* Achievements Grid */}
                <div className="max-w-3xl mx-auto grid gap-6">
                    {achievements.map((achievement, index) => {
                        const IconComponent = iconMap[achievement.icon] || Trophy;

                        return (
                            <div
                                key={achievement.title}
                                className="card p-6 md:p-8 card-hover"
                            >
                                <div className="flex items-start gap-4">
                                    {/* Icon */}
                                    <div className="p-3 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400">
                                        <IconComponent className="w-6 h-6" />
                                    </div>

                                    {/* Content */}
                                    <div>
                                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                                            {achievement.title}
                                        </h3>
                                        <p className="text-slate-600 dark:text-slate-400">
                                            {achievement.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
