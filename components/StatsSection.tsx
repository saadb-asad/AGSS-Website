import { Users, BookOpen, Trophy, Clock } from "lucide-react";

const stats = [
    { label: "Students Enrolled", value: "1,200+", icon: Users },
    { label: "Qualified Teachers", value: "85+", icon: BookOpen },
    { label: "Board Positions", value: "150+", icon: Trophy },
    { label: "Years of Legacy", value: "50+", icon: Clock },
];

const StatsSection = () => {
    return (
        <section className="py-20 bg-royal-blue text-white relative overflow-hidden">
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white hover:scale-105 transition-all duration-300 text-center"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-lemon-yellow text-royal-blue mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <stat.icon size={32} />
                            </div>
                            <h3 className="text-4xl font-extrabold text-white mb-2 group-hover:text-royal-blue transition-colors">
                                {stat.value}
                            </h3>
                            <p className="text-blue-100 font-medium group-hover:text-gray-600 transition-colors">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
