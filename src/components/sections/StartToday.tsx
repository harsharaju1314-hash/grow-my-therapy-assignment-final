import React from 'react';
import { ArrowRight } from 'lucide-react';

export function StartToday() {
    return (
        <section className="py-32 px-6 md:px-12 bg-primary text-primary-foreground text-center" id="contact">
            <div className="max-w-2xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-serif">
                    Get started today.
                </h2>
                <p className="font-sans text-lg md:text-xl leading-relaxed opacity-90">
                    Ready to take the first step towards a happier, healthier you? Contact me to book your first session. I look forward to starting this therapeutic journey with you.
                </p>

                <div className="pt-8">
                    <button className="group relative inline-flex items-center gap-3 px-8 py-4 border border-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 uppercase tracking-widest text-xs font-bold">
                        Get in Touch
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>
        </section>
    );
}
