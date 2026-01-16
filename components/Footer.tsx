import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, ArrowRight } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-royal-blue text-white pt-16 pb-8 border-t border-blue-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* School Info */}
                    <div className="space-y-6">
                        <div>
                            <span className="font-bold text-xl text-white tracking-wide uppercase leading-none block">Azam Girls</span>
                            <span className="text-lemon-yellow text-xs tracking-[0.2em] font-medium uppercase block">Secondary School</span>
                        </div>
                        <p className="text-blue-100 text-sm leading-relaxed">
                            Empowering young women with knowledge, integrity, and leadership skills. We are dedicated to creating a supportive environment for holistic growth.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-lemon-yellow hover:text-royal-blue transition-all duration-300">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-lemon-yellow hover:text-royal-blue transition-all duration-300">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-lemon-yellow hover:text-royal-blue transition-all duration-300">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white border-b-2 border-lemon-yellow inline-block pb-1">Quick Links</h3>
                        <ul className="space-y-3 text-sm text-blue-100">
                            <li>
                                <Link href="/about" className="hover:text-lemon-yellow transition-colors flex items-center group">
                                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-lemon-yellow" />
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/admissions" className="hover:text-lemon-yellow transition-colors flex items-center group">
                                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-lemon-yellow" />
                                    Admissions
                                </Link>
                            </li>
                            <li>
                                <Link href="/academics" className="hover:text-lemon-yellow transition-colors flex items-center group">
                                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-lemon-yellow" />
                                    Academics
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-lemon-yellow transition-colors flex items-center group">
                                    <ArrowRight size={14} className="mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-lemon-yellow" />
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Bulletin */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white border-b-2 border-lemon-yellow inline-block pb-1">Newsletter</h3>
                        <p className="text-blue-100 text-sm mb-4">Subscribe to get the latest news and updates from school.</p>
                        <form className="flex flex-col gap-3">
                            <input type="email" placeholder="Your Email Address" className="bg-white/10 text-white border border-blue-700 px-4 py-2 rounded focus:outline-none focus:ring-1 focus:ring-lemon-yellow text-sm placeholder-blue-200" />
                            <button type="submit" className="bg-lemon-yellow text-royal-blue px-4 py-2 rounded hover:bg-yellow-400 transition-colors text-sm font-bold">Subscribe</button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-white border-b-2 border-lemon-yellow inline-block pb-1">Contact Us</h3>
                        <ul className="space-y-4 text-sm text-blue-100">
                            <li className="flex items-start gap-4">
                                <div className="bg-white/10 p-2 rounded text-lemon-yellow shrink-0">
                                    <MapPin size={16} />
                                </div>
                                <span>
                                    123 Education Lane,<br />
                                    Model City, Country
                                </span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="bg-white/10 p-2 rounded text-lemon-yellow shrink-0">
                                    <Phone size={16} />
                                </div>
                                <span>+92 123 4567890</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="bg-white/10 p-2 rounded text-lemon-yellow shrink-0">
                                    <Mail size={16} />
                                </div>
                                <span>info@azamgirls.edu.pk</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-200">
                    <p>&copy; {new Date().getFullYear()} Azam Girls Secondary School. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-lemon-yellow transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-lemon-yellow transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
