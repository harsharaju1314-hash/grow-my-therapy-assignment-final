"use client";

import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import * as motion from "framer-motion/client";

export function ProfessionalBackground() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const qualifications = [
        {
            category: "Education",
            items: [
                "Ph.D. in Clinical Psychology, University of California, Los Angeles",
                "M.A. in Psychology, Stanford University",
                "B.A. in Psychology, University of Southern California"
            ]
        },
        {
            category: "Licensure",
            items: [
                "Licensed Clinical Psychologist (CA License #PSY12345)",
                "Licensed Marriage and Family Therapist (LMFT #98765)"
            ]
        },
        {
            category: "Certifications",
            items: [
                "Certified EMDR Therapist",
                "Advanced Training in Mindfulness-Based Stress Reduction (MBSR)",
                "Gottman Method Couples Therapy - Level 1 & 2"
            ]
        }
    ];

    const toggleSection = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-6 md:px-12 bg-muted text-primary font-sans" id="background">
            <div className="max-w-2xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-4xl font-serif mb-16"
                >
                    My Professional Background
                </motion.h2>

                <div className="space-y-0 border-t border-primary/20">
                    {qualifications.map((section, index) => (
                        <div key={index} className="border-b border-primary/20">
                            <button
                                onClick={() => toggleSection(index)}
                                className="w-full flex justify-between items-center py-6 text-left group hover:opacity-70 transition-opacity"
                            >
                                <span className="text-xl md:text-2xl font-serif text-primary">
                                    {section.category}
                                </span>
                                <span className="text-primary/60 ml-4">
                                    {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                </span>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <ul className="text-left space-y-3 font-sans text-muted-foreground text-lg pb-8 pl-4">
                                    {section.items.map((item, i) => (
                                        <li key={i}>{item}</li>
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
