import React from 'react';
import { Helmet } from "react-helmet-async";

const TermsAndConditions = () => {
    return (
        <div className="bg-white">
            <Helmet>
                <title>NIYOR | নিওর - TERMS & CONDITIONS</title>
            </Helmet>

            <div className="relative h-[35vh] w-full overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80"
                    alt="Terms and Conditions"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <h1 className="text-white text-3xl md:text-4xl tracking-[0.28em] font-light text-center px-4">
                        TERMS & CONDITIONS
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-20">
                <div className="text-center max-w-3xl mx-auto space-y-6">
                    <p className="text-[#B08A3C] tracking-[0.35em] text-sm">
                        TERMS OF USE | ব্যবহারের শর্তাবলী
                    </p>

                    <p className="text-neutral-700 leading-relaxed text-[15px]">
                        By accessing and purchasing from NIYOR, you agree to follow the terms and conditions outlined below.
                    </p>

                    <p className="text-neutral-600 leading-relaxed text-[15px]">
                        নিওরের ওয়েবসাইট ব্যবহার বা পণ্য ক্রয়ের মাধ্যমে আপনি নিচের শর্তাবলীর সাথে সম্মত হচ্ছেন।
                    </p>
                </div>

                <div className="flex items-center justify-center my-16">
                    <div className="w-16 h-px bg-neutral-300"></div>
                    <div className="mx-3 w-2 h-2 rounded-full bg-[#B08A3C]"></div>
                    <div className="w-16 h-px bg-neutral-300"></div>
                </div>

                <div className="space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Product Information
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            We try our best to present product details, colors, and descriptions accurately.
                            However, slight differences may occur due to lighting, photography, or screen settings.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Pricing & Availability
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Product prices and availability are subject to change without prior notice.
                            NIYOR reserves the right to modify or discontinue any product at any time.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Orders
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            After placing an order, you may receive confirmation from our side.
                            We reserve the right to cancel or refuse any order if necessary.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Intellectual Property
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            All content on this website, including images, branding, design elements,
                            and text, belongs to NIYOR unless otherwise stated.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            User Responsibility
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            You agree not to misuse the website, attempt unauthorized access,
                            or use our content for unlawful purposes.
                        </p>
                    </div>
                </div>

                <div className="mt-20 text-center max-w-2xl mx-auto bg-neutral-50 py-12 px-6 rounded-md">
                    <p className="text-neutral-800 italic text-lg leading-relaxed">
                        “Grace in design should be matched by clarity in trust.”
                    </p>
                    <p className="mt-4 text-[#B08A3C] tracking-[0.2em] text-sm">
                        — NIYOR
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;