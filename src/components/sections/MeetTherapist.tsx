
import React from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import * as motion from "framer-motion/client";

export function MeetTherapist() {
    return (
        <section className="py-24 px-6 md:px-12 bg-muted flex items-center min-h-[90vh]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Left Column: Text Content */}
                <div className="space-y-8 order-2 md:order-1">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-5xl md:text-6xl font-serif text-primary -ml-1"
                    >
                        Hi, I'm Dr. Maya.
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="space-y-6 text-muted-foreground font-sans text-lg leading-relaxed max-w-lg"
                    >
                        <p>
                            I take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to feel supportive, while still leaving space for reflection and depth.
                        </p>
                        <p>
                            I integrate evidence-based methods such as cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques to help you understand both the emotional and physiological sides of what you're experiencing.
                        </p>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="group flex items-center gap-3 px-8 py-4 border border-primary hover:bg-primary hover:text-white transition-colors duration-300 uppercase tracking-widest text-xs font-bold mt-4"
                    >
                        Let's Chat
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                </div>

                {/* Right Column: Arched Image with Overlay */}
                <div className=" relative w-full aspect-[2/3] max-w-sm mx-auto md:mx-35 order-1 md:order-2">
                    {/* Main Arched Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0 top-0 left-0 right-12 bottom-12 rounded-t-[500px] overflow-hidden bg-muted"
                    >
                        <Image
                            src="/meet-main.jpg"
                            alt="Dr. Maya Reynolds"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    {/* Secondary Square Overlay Image */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        className="absolute -bottom-12 -right-12 w-[225px] h-[225px] overflow-hidden rounded-full border-1 border-background shadow-xl"
                    >
                        <Image
                            src="/meet-detail.jpg"
                            alt="Detail shot"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
