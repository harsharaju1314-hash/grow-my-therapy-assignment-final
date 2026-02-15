
import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import * as motion from "framer-motion/client";

export function NotAlone() {
    return (
        <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[100vh]">
            {/* Left Column: Image */}
            <div className="relative w-full min-h-[50vh] md:min-h-full order-1">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                >
                    <Image
                        src="/not-alone.jpg"
                        alt="Supportive environment"
                        fill
                        className="object-cover"
                    />
                </motion.div>
            </div>

            {/* Right Column: Text Content */}
            <div className="flex flex-col justify-center px-8 md:px-24 py-20 bg-secondary order-2 text-secondary-foreground">
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl space-y-8"
                >
                    <h2 className="text-4xl md:text-5xl font-serif leading-[1.1]">
                        Healing starts with being heard.
                    </h2>

                    <ul className="space-y-4 font-sans text-base md:text-lg pl-4 list-disc marker:text-primary/60">
                        <li>Do you feel successful on the outside, but empty on the inside?</li>
                        <li>Are you constantly worrying about the future or replaying the past?</li>
                        <li>Is perfectionism keeping you from enjoying your achievements?</li>
                        <li>Do you struggle to quiet your mind and truly rest?</li>
                    </ul>

                    <div className="pt-12 border-t border-primary/20 w-full">
                        <button className="group flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:opacity-70 transition-opacity text-primary">
                            Explore Therapy
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
