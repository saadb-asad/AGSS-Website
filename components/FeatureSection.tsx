import { Microscope, Activity, Monitor, Music, Globe, Award } from "lucide-react";

const features = [
    {
        title: "Modern Science Labs",
        description: "State-of-the-art physics, chemistry, and biology laboratories for hands-on learning.",
        icon: Microscope,
    },
    {
        title: "Sports Complex",
        description: "Extensive sports facilities including indoor courts and outdoor fields for physical development.",
        icon: Activity,
    },
    {
        title: "Computer Center",
        description: "Advanced computer labs with high-speed internet to foster digital literacy.",
        icon: Monitor,
    },
    {
        title: "Arts & Culture",
        description: "Dedicated spaces for fine arts, music, and drama to unleash creative potential.",
        icon: Music,
    },
    {
        title: "Global Perspective",
        description: "Curriculum designed to prepare students for international standards and challenges.",
        icon: Globe,
    },
    {
        title: "Scholarship Program",
        description: "Merit-based scholarships to support and encourage talented students.",
        icon: Award,
    },
];

const FeatureSection = () => {
    return (
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute right-0 top-0 w-96 h-96 bg-royal-blue rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-royal-blue font-bold tracking-widest uppercase mb-2">Why Choose Us</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-royal-blue mb-6">
                        Excellence in Every Aspect
                    </h3>
                    <p className="text-gray-600 text-lg">
                        We provide a nurturing environment with top-tier facilities to ensure comprehensive development of every student.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl hover:shadow-blue-900/10 border border-gray-100 transition-all duration-300 group hover:-translate-y-1"
                        >
                            <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center text-royal-blue mb-6 group-hover:bg-royal-blue group-hover:text-lemon-yellow transition-colors">
                                <feature.icon size={28} />
                            </div>
                            <h4 className="text-xl font-bold text-royal-blue mb-3 group-hover:text-royal-blue transition-colors">
                                {feature.title}
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
