import Link from 'next/link';

export function Footer() {
    return (
        <footer className="w-full font-sans text-primary">
            {/* Top Section: Main Content */}
            <div className="bg-muted pt-24 pb-20 px-10 md:px-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Column 1: Brand & Contact Info */}
                    <div className="md:col-span-2 space-y-8">
                        <h2 className="text-3xl md:text-4xl font-serif">Dr. Maya Reynolds</h2>

                        <div className="space-y-4 text-lg">
                            <p>
                                123th Street<br />
                                Santa Monica, CA 90401
                            </p>

                            <div className="flex flex-col items-start gap-1">
                                <a href="mailto:hello@drmayareynolds.com" className="border-b border-primary hover:opacity-70 transition-opacity pb-0.5">
                                    hello@drmayareynolds.com
                                </a>
                                <a href="tel:5551234567" className="border-b border-primary hover:opacity-70 transition-opacity pb-0.5">
                                    (555) 123-4567
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Hours */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-serif">Hours</h3>
                        <div className="space-y-1 text-lg">
                            <p>Monday – Friday</p>
                            <p>10am – 6pm</p>
                        </div>
                    </div>

                    {/* Column 3: Find (Navigation) */}
                    <div className="space-y-10">
                        <h3 className="text-2xl font-serif">Find</h3>
                        <nav className="flex flex-col items-start gap-2 text-lg">
                            <Link href="/" className="border-b border-primary pb-0.5 hover:opacity-70 transition-opacity">Home</Link>
                            <Link href="#contact" className="border-b border-primary pb-0.5 hover:opacity-70 transition-opacity">Contact</Link>
                            <Link href="#blog" className="border-b border-primary pb-0.5 hover:opacity-70 transition-opacity">Blog</Link>
                        </nav>
                    </div>

                </div>
            </div>

            {/* Bottom Section: Legal */}
            <div className="bg-black text-white/60 py-12 px-6 md:px-12 text-sm">
                <div className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-center">
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8 underline underline-offset-4 decoration-1 decoration-white/30">
                        <Link href="#" className="hover:text-white">Privacy & Cookies Policy</Link>
                        <Link href="#" className="hover:text-white">Good Faith Estimate</Link>
                        <Link href="#" className="hover:text-white">Website Terms & Conditions</Link>
                        <Link href="#" className="hover:text-white">Disclaimer</Link>
                    </div>

                    <div className="space-y-4">
                        <p className="text-xs tracking-wider opacity-60">
                            Website Template Credits: Go Bloom Creative
                        </p>
                        <p className="text-xs uppercase tracking-widest mt-4">
                            All Rights Reserved &copy; {new Date().getFullYear()} Dr. Maya Reynolds, PsyD.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
