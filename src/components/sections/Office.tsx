
import React from 'react';
import Image from 'next/image';

export function Office() {
    return (
        <section className="py-24 px-6 md:px-12 bg-background">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto space-y-4">
                    <h2 className="text-3xl md:text-4xl font-serif text-primary">
                        A Calm Space for Healing
                    </h2>
                    <p className="text-muted-foreground font-sans">
                        My office is a quiet, private space designed to feel calm and grounding. Located in Santa Monica, it offers a comfortable environment with natural light—a sanctuary to slow down and reconnect.
                    </p>
                </div>

                {/* Images Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative h-64 md:h-80 rounded-sm overflow-hidden group">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                        <Image
                            src="/office-1.jpg"
                            alt="Waiting Room"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                    <div className="relative h-64 md:h-80 rounded-sm overflow-hidden group">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                        <Image
                            src="/office-2.jpg"
                            alt="Therapy Room"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                    <div className="relative h-64 md:h-80 rounded-sm overflow-hidden group">
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                        <Image
                            src="/office-3.jpg"
                            alt="Office Detail"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Location Info */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-sm text-primary/80 pt-8 border-t border-primary/20 mt-8">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold uppercase tracking-wider text-xs">Address</span>
                        <span>123th Street 45 W, Santa Monica, CA 90401</span>
                    </div>
                    <div className="hidden md:block w-px h-4 bg-primary/20" />
                    <div className="flex items-center gap-2">
                        <span className="font-semibold uppercase tracking-wider text-xs">Availability</span>
                        <span>In-person & Virtual Sessions</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
