import React from 'react';
import Image from 'next/image';
import * as motion from "framer-motion/client";

const specialties = [
    {
        title: "Anxiety",
        description: "Quiet the relentless inner critic. Manage high-functioning anxiety and perfectionism to find peace without sacrificing your ambition.",
        image: "/specialty-1.jpg",
    },
    {
        title: "Relationships",
        description: "Navigate complex personal and professional dynamics. Learn to set healthy boundaries and deepen your connections with others.",
        image: "/specialty-2.jpg",
    },
    {
        title: "Burnout",
        description: "Restore your vitality and find sustainable balance. We'll identify the root causes of your exhaustion and build a resilient path forward.",
        image: "/specialty-3.jpg",
    },
];

export function Specialties() {
    return (
        <section className="py-24 px-6 md:px-25 bg-background text-center" id="specialties">
            <div className="max-w-7xl mx-auto space-y-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-serif text-primary"
                >
                    My Specialties
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {specialties.map((specialty, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                            className="bg-muted p-8 pb-0 pt-10 flex flex-col justify-between h-full border border-primary/20 group hover:border-primary/40 transition-colors rounded-sm"
                        >
                            <div className="space-y-6 text-left">
                                <h3 className="text-xl font-bold font-sans text-primary">{specialty.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed font-sans">
                                    {specialty.description}
                                </p>
                            </div>

                            <div className="mt-8 relative w-56 h-56 mx-auto -mb-12 overflow-hidden rounded-full group-hover:scale-105 transition-transform duration-500 ease-out">
                                <Image
                                    src={specialty.image}
                                    alt={specialty.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
