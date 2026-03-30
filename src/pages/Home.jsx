import { Link } from "react-router";
import {
    FiTruck,
    FiShield,
    FiRefreshCcw,
} from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import FeaturedProducts from "../components/HomeComponents/FeaturedProducts";
import TopSellingProducts from "../components/HomeComponents/TopSellingProducts";
import HeroProduct from "../components/HomeComponents/HeroProduct";
import WhatPeopleSay from "../components/HomeComponents/WhatPeopleSay";
import NewsLetter from "../components/HomeComponents/NewsLetter";

const Home = () => {
    return (
        <div className="bg-white">
            <Helmet>
                <title>NIYOR | নিওর - HOME</title>
            </Helmet>

            {/* HERO */}
            <HeroProduct />

            {/* USP BAR */}
            <section className="border-y border-neutral-200 bg-white">
                <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex items-start gap-3">
                        <FiTruck className="text-[#B08A3C] mt-1" />
                        <div>
                            <p className="text-neutral-900 tracking-wide">Fast Delivery</p>
                            <p className="text-neutral-500 text-sm mt-1">
                                Delivered across Bangladesh.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <FiShield className="text-[#B08A3C] mt-1" />
                        <div>
                            <p className="text-neutral-900 tracking-wide">Quality Promise</p>
                            <p className="text-neutral-500 text-sm mt-1">
                                Premium fabrics & finishing.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <FiRefreshCcw className="text-[#B08A3C] mt-1" />
                        <div>
                            <p className="text-neutral-900 tracking-wide">Easy Exchange</p>
                            <p className="text-neutral-500 text-sm mt-1">
                                Hassle-free support for issues.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURED (dynamic) */}
            <FeaturedProducts />

            {/* STORY STRIP */}
            <section className="bg-neutral-50 border-y border-neutral-200">
                <div className="max-w-6xl mx-auto px-6 py-20 text-center">
                    <h2 className="text-2xl tracking-wide text-neutral-800">
                        Where Heritage Meets Minimalism
                    </h2>
                    <p className="mt-6 text-neutral-600 leading-relaxed max-w-3xl mx-auto">
                        Every NIYOR piece is designed to feel calm, refined, and timeless.
                        Not loud—just confident.
                    </p>
                    <p className="mt-3 text-neutral-500 leading-relaxed max-w-3xl mx-auto">
                        নিওর বিশ্বাস করে পোশাক হবে নীরব আত্মবিশ্বাসের ভাষা—যেখানে ঐতিহ্য ও আধুনিকতা একসাথে।
                    </p>

                    <Link
                        to="/about"
                        className="inline-block mt-8 text-[#B08A3C] border-b border-[#B08A3C] pb-1 hover:opacity-70 transition"
                    >
                        Read our story →
                    </Link>
                </div>
            </section>

            {/* BEST SELLERS (dynamic) */}
            <TopSellingProducts />

            {/* SOCIAL PROOF */}
            <WhatPeopleSay />

            {/* NEWSLETTER */}
            <NewsLetter />

            {/* FINAL CTA */}
            <section className="bg-[#111] py-20 text-center">
                <p className="text-[#E5C98B] tracking-[0.3em] text-xs">NIYOR | নিওর</p>
                <h2 className="mt-4 text-white text-3xl tracking-wide">
                    Discover Your Signature Look
                </h2>
                <Link
                    to="/shop"
                    className="inline-block mt-8 px-8 py-3 bg-[#B08A3C] text-white hover:opacity-90 transition rounded-md"
                >
                    Shop Now
                </Link>
            </section>
        </div>
    );
};

export default Home;