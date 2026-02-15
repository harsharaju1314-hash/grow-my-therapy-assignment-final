
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';
import * as motion from "framer-motion/client";

const faqs = [
    {
        question: "Do you take insurance?",
        answer: "I am an out-of-network provider. This means I do not bill insurance directly. However, I can provide you with a monthly superbill that you can submit to your insurance company for potential reimbursement."
    },
    {
        question: "What are your rates?",
        answer: "My rate is $250 per 50-minute session. I offer a limited number of sliding scale slots for clients in financial need."
    },
    {
        question: "Do you have any openings?",
        answer: "Yes, I am currently accepting new clients for both in-person sessions in Santa Monica and virtual sessions across California. Please contact me to schedule a consultation."
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 px-6 md:px-12 bg-background flex items-center min-h-[80vh]" id="faq">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

                {/* Left Column: Arched Image */}
                <div className="relative w-full aspect-[3/4] md:aspect-[4/5] max-w-md mx-auto md:mx-0 order-2 md:order-1">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0 rounded-t-[1000px] overflow-hidden bg-muted"
                    >
                        <Image
                            src="/faq.png"
                            alt="Soft, calming florals"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>

                {/* Right Column: FAQ Accordion */}
                <div className="space-y-12 order-1 md:order-2 pt-12">
                    <motion.h2
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl font-serif text-primary"
                    >
                        FAQs
                    </motion.h2>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="border-b border-primary/20 pb-4"
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full flex justify-between items-center py-4 text-left group"
                                >
                                    <span className="text-xl md:text-2xl font-serif text-primary group-hover:text-primary/80 transition-colors">
                                        {faq.question}
                                    </span>
                                    <span className="text-primary/60 ml-4">
                                        {openIndex === index ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                                    </span>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    <p className="text-muted-foreground font-sans pb-4 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
