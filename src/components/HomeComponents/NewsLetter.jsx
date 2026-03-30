import { FiMail } from "react-icons/fi";

const NewsLetter = () => {
    return (
        <section className="bg-neutral-50 border-t border-neutral-200">
            <div className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-2xl tracking-wide text-neutral-800">
                            Join the NIYOR Circle
                        </h2>
                        <p className="mt-4 text-neutral-600 leading-relaxed">
                            Get early access to new drops, special offers, and style updates.
                        </p>
                        <p className="mt-2 text-neutral-500 leading-relaxed">
                            নতুন কালেকশন ও অফারের খবর আগে পেতে সাবস্ক্রাইব করুন।
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex items-center gap-2 w-full border border-neutral-200 bg-white rounded-md px-3 py-2">
                            <FiMail className="text-neutral-500" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full text-sm outline-none text-neutral-700 placeholder:text-neutral-400"
                            />
                        </div>
                        <button className="px-6 py-3 bg-[#B08A3C] text-white rounded-md hover:opacity-90 transition text-sm tracking-wide">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsLetter;