"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import * as motion from "framer-motion/client";
import { Menu, X } from 'lucide-react';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.5 }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <nav className="w-full py-6 px-6 md:px-12 flex justify-between items-center bg-transparent relative z-50 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-2xl font-serif font-medium tracking-wide text-foreground relative z-50"
            >
                <Link href="/">Dr. Maya Reynolds</Link>
            </motion.div>

            {/* Desktop Menu */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="hidden md:flex items-center gap-8 font-sans text-sm font-medium tracking-wide text-foreground/80"
            >
                <Link href="#about" className="hover:text-primary transition-colors">About</Link>
                <Link href="#specialties" className="hover:text-primary transition-colors">Specialties</Link>
                <Link href="#faq" className="hover:text-primary transition-colors">FAQ</Link>
                <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
            </motion.div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden relative z-50">
                <button onClick={toggleMenu} aria-label="Toggle Menu">
                    {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <motion.div
                initial="closed"
                animate={isOpen ? "open" : "closed"}
                variants={menuVariants}
                className="fixed inset-0 bg-background flex flex-col items-center justify-center space-y-8 md:hidden z-40"
            >
                <Link href="#about" onClick={toggleMenu} className="text-2xl font-serif hover:text-primary transition-colors">About</Link>
                <Link href="#specialties" onClick={toggleMenu} className="text-2xl font-serif hover:text-primary transition-colors">Specialties</Link>
                <Link href="#faq" onClick={toggleMenu} className="text-2xl font-serif hover:text-primary transition-colors">FAQ</Link>
                <Link href="#contact" onClick={toggleMenu} className="text-2xl font-serif hover:text-primary transition-colors">Contact</Link>
            </motion.div>
        </nav>
    );
}
