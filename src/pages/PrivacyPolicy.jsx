import React from 'react';
import { Helmet } from "react-helmet-async";

const PrivacyPolicy = () => {
    return (
        <div className="bg-white">
            <Helmet>
                <title>NIYOR | নিওর - PRIVACY POLICY</title>
            </Helmet>

            <div className="relative h-[35vh] w-full overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
                    alt="Privacy Policy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <h1 className="text-white text-3xl md:text-4xl tracking-[0.28em] font-light text-center px-4">
                        PRIVACY POLICY
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-20">
                <div className="text-center max-w-3xl mx-auto space-y-6">
                    <p className="text-[#B08A3C] tracking-[0.35em] text-sm">
                        PRIVACY & DATA | গোপনীয়তা নীতি
                    </p>

                    <p className="text-neutral-700 leading-relaxed text-[15px]">
                        At NIYOR, your privacy matters. We collect only the information necessary
                        to process your orders, improve your shopping experience, and communicate with you.
                    </p>

                    <p className="text-neutral-600 leading-relaxed text-[15px]">
                        নিওরে আমরা আপনার ব্যক্তিগত তথ্যের গোপনীয়তাকে গুরুত্ব দিই। আপনার অর্ডার সম্পন্ন,
                        সেবা উন্নত এবং যোগাযোগের প্রয়োজনে প্রয়োজনীয় তথ্যই সংগ্রহ করা হয়।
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
                            Information We Collect
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            We may collect your name, phone number, email address, shipping address,
                            and order-related information when you shop with us.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            How We Use Your Information
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Your information is used to confirm orders, process deliveries,
                            provide customer support, and improve our services.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Data Protection
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            We take reasonable steps to protect your information and do not sell,
                            rent, or misuse your personal data.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Third-Party Services
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            In some cases, trusted third-party services may help us with payments,
                            delivery, or analytics. They only access what is necessary for service delivery.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            Your Consent
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            By using our website, you consent to this privacy policy and the collection
                            of required information for operational purposes.
                        </p>
                    </div>
                </div>

                <div className="mt-20 text-center max-w-2xl mx-auto bg-neutral-50 py-12 px-6 rounded-md">
                    <p className="text-neutral-800 italic text-lg leading-relaxed">
                        “Privacy is a form of respect, and respect is part of our brand.”
                    </p>
                    <p className="mt-4 text-[#B08A3C] tracking-[0.2em] text-sm">
                        — NIYOR
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;