import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Stack from "./Stack";

const HeroSection = () => {
    const images = [
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1544531696-605d50698733?q=80&w=500&auto=format",
        "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=500&auto=format",
        "https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=500&auto=format"
    ];

    return (
        <div className="relative bg-royal-blue text-white overflow-hidden min-h-[90vh] flex items-center">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-white opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[30rem] h-[30rem] rounded-full bg-lemon-yellow opacity-10 blur-3xl"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left z-10">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-lemon-yellow text-sm font-semibold mb-6 shadow-sm animate-fade-in-up">
                        <Sparkles size={16} className="mr-2 text-lemon-yellow" />
                        <span>Admissions Open for 2026-2027</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight text-white drop-shadow-sm">
                        Igniting Minds, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-lemon-yellow to-yellow-200">
                            Shaping Futures
                        </span>
                    </h1>

                    <p className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl text-blue-100 mb-10 leading-relaxed font-medium">
                        Experience a world-class education where tradition meets innovation. At Azam Girls School, we empower the next generation of women leaders.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link
                            href="/admissions"
                            className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-royal-blue bg-lemon-yellow hover:bg-yellow-400 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Apply Now
                            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex items-center justify-center px-8 py-4 border-2 border-lemon-yellow text-base font-bold rounded-full text-lemon-yellow hover:bg-lemon-yellow/10 transition-colors"
                        >
                            Discover More
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-blue-100 text-sm font-medium">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`w-10 h-10 rounded-full border-2 border-royal-blue bg-blue-${i * 100} flex items-center justify-center text-xs overflow-hidden shadow-sm`}>
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <span className="text-lemon-yellow font-bold block text-lg">5000+</span>
                            Alumni Worldwide
                        </div>
                    </div>
                </div>

                {/* Right Side Image/Visual with Stack */}
                <div className="hidden lg:block relative z-10 h-[600px] w-full max-w-lg mx-auto">
                    <Stack
                        randomRotation={true}
                        sensitivity={180}
                        sendToBackOnClick={true}
                        cards={images.map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`card-${i + 1}`}
                                className="w-full h-full object-cover"
                            />
                        ))}
                    />
                    {/* Floating Badge */}
                    <div className="absolute bottom-10 -left-12 bg-white p-4 rounded-xl shadow-xl animate-bounce-slow border border-gray-100 z-20">
                        <div className="text-center">
                            <span className="block text-4xl font-black text-royal-blue">50+</span>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Years of<br />Excellence</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default HeroSection;
