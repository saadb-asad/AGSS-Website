"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Admissions", href: "/admissions" },
        { name: "Academics", href: "/academics" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-50 p-2 rounded-full hidden sm:block">
                            <GraduationCap className="text-royal-blue" size={24} />
                        </div>

                        <Link href="/" className="flex flex-col">
                            <span className="font-bold text-2xl text-royal-blue tracking-wide uppercase leading-none">Azam Girls</span>
                            <span className="text-yellow-600 text-xs tracking-[0.2em] font-medium uppercase">Secondary School</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-700 hover:text-royal-blue transition-colors duration-200 font-medium text-base tracking-wide relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-royal-blue transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}
                        <Link
                            href="/admissions"
                            className="bg-royal-blue text-white px-6 py-2.5 rounded-full hover:bg-lemon-yellow hover:text-royal-blue transition-all font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                            Apply Now
                        </Link>
                    </div>

                    <div className="flex items-center md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-royal-blue hover:text-yellow-500 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden bg-white border-t border-gray-100 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-4 pt-4 pb-6 space-y-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={toggleMenu}
                            className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-royal-blue hover:bg-blue-50 rounded-lg transition-colors border-l-4 border-transparent hover:border-royal-blue"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/admissions"
                        onClick={toggleMenu}
                        className="block w-full text-center px-4 py-3 mt-6 text-lg font-bold bg-royal-blue text-white rounded-lg hover:bg-blue-800 shadow-md"
                    >
                        Apply Now
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
