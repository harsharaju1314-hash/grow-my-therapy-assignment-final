
"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import * as motion from "framer-motion/client";

export function Hero() {
    const textVariants = {
        hidden: { y: "100%", opacity: 0 },
        visible: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: {
                delay: i * 0.1,
                duration: 0.8,
            },
        }),
    };

    return (
        <section className="relative w-full min-h-[90vh] flex flex-col justify-center px-6 md:px-12 pb-12 max-w-7xl mx-auto overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Column: Image with Arch */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative w-full max-w-[382px] aspect-[2/3] mx-auto md:mx-0 md:mr-auto"
                >
                    <div className="absolute inset-0 rounded-t-[500px] overflow-hidden bg-muted">
                        <div className="w-full h-full relative">
                            <Image
                                src="/hero.jpg"
                                alt="Dr. Maya Reynolds"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Right Column: Text Content */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-8">
                    <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1]">
                        {/* Line 1 */}
                        <div className="block overflow-hidden">
                            <motion.span custom={0} variants={textVariants} initial="hidden" animate="visible" className="inline-block mr-3">
                                Live
                            </motion.span>
                            <motion.span custom={1} variants={textVariants} initial="hidden" animate="visible" className="inline-block mr-3 text-primary">
                                your
                            </motion.span>
                            <motion.span custom={2} variants={textVariants} initial="hidden" animate="visible" className="inline-block">
                                life
                            </motion.span>
                        </div>
                        {/* Line 2 */}
                        <div className="block overflow-hidden">
                            <motion.span custom={3} variants={textVariants} initial="hidden" animate="visible" className="inline-block mr-3">
                                with
                            </motion.span>
                            <motion.span custom={4} variants={textVariants} initial="hidden" animate="visible" className="inline-block mr-3">
                                clarity
                            </motion.span>
                            <motion.span custom={5} variants={textVariants} initial="hidden" animate="visible" className="inline-block mr-3">
                                &
                            </motion.span>
                            <motion.span custom={6} variants={textVariants} initial="hidden" animate="visible" className="inline-block">
                                calm
                            </motion.span>
                        </div>
                    </h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                    >
                        <p className="text-lg md:text-xl text-muted-foreground font-sans tracking-wide">
                            Compassionate, grounded therapy for adults in Santa Monica, CA.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
                    >
                        <button className="group flex items-center gap-2 px-8 py-4 border border-foreground/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 rounded-sm uppercase tracking-widest text-xs font-bold mt-4 cursor-pointer">
                            Connect with me
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
