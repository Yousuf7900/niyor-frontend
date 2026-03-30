import React from 'react';
import { Helmet } from "react-helmet-async";

const ReturnAndExchange = () => {
    return (
        <div className="bg-white">
            <Helmet>
                <title>NIYOR | নিওর - Return & Exchange</title>
            </Helmet>

            <div className="relative h-[35vh] w-full overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
                    alt="Return and Exchange"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <h1 className="text-white text-3xl md:text-4xl tracking-[0.28em] font-light text-center px-4">
                        RETURN & EXCHANGE
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-20">
                <div className="text-center max-w-3xl mx-auto space-y-6">
                    <p className="text-[#B08A3C] tracking-[0.35em] text-sm">
                        RETURN POLICY | রিটার্ন নীতি
                    </p>

                    <p className="text-neutral-700 leading-relaxed text-[15px]">
                        At NIYOR, we aim to ensure that every order reaches you in the expected condition.
                        If you receive a damaged, defective, or incorrect item, our return and exchange policy
                        is designed to support a fair resolution.
                    </p>

                    <p className="text-neutral-600 leading-relaxed text-[15px]">
                        নিওর চেষ্টা করে প্রতিটি অর্ডার সঠিক ও প্রত্যাশিত অবস্থায় পৌঁছে দিতে।
                        যদি আপনি ক্ষতিগ্রস্ত, ত্রুটিপূর্ণ বা ভুল পণ্য পান, তবে আমাদের রিটার্ন ও এক্সচেঞ্জ নীতিমালা
                        আপনার জন্য একটি ন্যায্য সমাধান নিশ্চিত করার উদ্দেশ্যে তৈরি।
                    </p>
                </div>

                <div className="flex items-center justify-center my-16">
                    <div className="w-16 h-px bg-neutral-300"></div>
                    <div className="mx-3 w-2 h-2 rounded-full bg-[#B08A3C]"></div>
                    <div className="w-16 h-px bg-neutral-300"></div>
                </div>

                <div className="space-y-12">
                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            1. Eligibility for Return or Exchange
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Return or exchange requests are accepted only when the delivered product is damaged,
                            defective, or different from the item originally ordered.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            2. Request Timeframe
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Any return or exchange request must be submitted within 3 days of receiving the order.
                            Requests made after this period may not be considered.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            3. Product Condition
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            To qualify for return or exchange, the item must remain unused, unwashed,
                            and in its original condition, including packaging, tags, and any accompanying materials.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            4. Non-Returnable Situations
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Returns or exchanges will not be accepted for reasons such as change of mind,
                            slight color variation caused by photography or screen settings, or incorrect size selection by the customer.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            5. Review and Approval
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            All requests are subject to review by our support team. Customers may be asked to provide
                            the order number, clear product images, and a short explanation of the issue before approval.
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl tracking-wide text-neutral-800">
                            6. Exchange Process
                        </h2>
                        <p className="text-neutral-600 leading-relaxed text-sm">
                            Once a request is approved, our team will provide the next steps for exchange or resolution.
                            Processing time may vary depending on product availability and delivery location.
                        </p>
                    </section>
                </div>

                <div className="mt-20 text-center max-w-2xl mx-auto bg-neutral-50 py-12 px-6 rounded-md border border-neutral-200">
                    <p className="text-neutral-800 italic text-lg leading-relaxed">
                        “Service does not end at purchase. It continues through accountability.”
                    </p>
                    <p className="mt-4 text-[#B08A3C] tracking-[0.2em] text-sm">
                        — NIYOR SUPPORT
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ReturnAndExchange;