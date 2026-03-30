import { FiStar } from "react-icons/fi";

const WhatPeopleSay = () => {

    return (
        <section className="bg-white border-t border-neutral-200 py-20">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-2xl tracking-[0.18em] text-neutral-800">
                        WHAT PEOPLE SAY
                    </h2>
                    <p className="mt-3 text-neutral-500 text-sm">
                        Real words from our customers
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {[
                        {
                            name: "Rahim",
                            text: "The fabric quality feels premium and the fitting is perfect. Looks super classy.",
                        },
                        {
                            name: "Sabbir",
                            text: "Minimal and elegant. Exactly the vibe I wanted. Delivery was quick too.",
                        },
                        {
                            name: "Nafi",
                            text: "NIYOR feels like a real brand. The finishing is clean and comfortable.",
                        },
                    ].map((t, i) => (
                        <div key={i} className="border border-neutral-200 rounded-md p-8 bg-white">
                            <div className="flex items-center gap-1 text-[#B08A3C]">
                                <FiStar /><FiStar /><FiStar /><FiStar /><FiStar />
                            </div>
                            <p className="mt-5 text-neutral-600 leading-relaxed">“{t.text}”</p>
                            <p className="mt-6 text-neutral-800 tracking-wide text-sm">— {t.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhatPeopleSay;