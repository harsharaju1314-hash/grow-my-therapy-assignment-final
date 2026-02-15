
import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import * as motion from "framer-motion/client";

export function About() {
    return (
        <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-screen" id="about">
            {/* Left Column: Text Content */}
            <div className="flex flex-col justify-center px-8 md:px-24 py-20 bg-muted order-2 md:order-1">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl mx-auto md:mx-0 space-y-8"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                        Live a fulfilling life.
                    </h2>

                    <div className="space-y-6 text-muted-foreground font-sans text-lg leading-relaxed">
                        <p>
                            Dr. Maya Reynolds offers a safe, non-judgmental space for you to explore your inner world. With over 15 years of clinical experience, she specializes in helping high-achieving professionals navigate anxiety, burnout, and relationship challenges.
                        </p>
                        <p>
                            Her approach combines evidence-based therapies like CBT and ACT with deep, psychodynamic insight, allowing for both immediate symptom relief and long-term transformation.
                        </p>
                    </div>

                    <button className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/70 transition-colors">
                        More about Dr. Reynolds
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </motion.div>
            </div>

            {/* Right Column: Image */}
            <div className="relative w-full min-h-[50vh] md:min-h-screen order-1 md:order-2 bg-muted">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    <Image
                        src="/about.jpg"
                        alt="Calm therapy session"
                        fill
                        className="object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
}
