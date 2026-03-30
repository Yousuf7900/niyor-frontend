import useProducts from "../../hooks/useProducts";
import img from '../../../public/Niyorlogo.png'
import { Link } from "react-router";
import { FiArrowRight } from "react-icons/fi";
import { useMemo } from "react";
const FALLBACK_IMG = img;

const FeaturedProducts = () => {

    const [products] = useProducts();

    const safeImg = (p) => {
        return p?.images?.[0] || FALLBACK_IMG;
    };

    const safePrice = (p) => {
        return Number(p?.discountPrice ?? p?.price ?? 0);
    };

    const featured = useMemo(() => {
        const featuredOnly = (products || []).filter(p => p?.isFeatured);
        const rest = (products || []).filter(p => !p?.isFeatured);
        return [...featuredOnly, ...rest].slice(0, 3);
    }, [products]);

    return (
        <section className="max-w-7xl mx-auto px-4 py-20">
            <div className="text-center mb-12">
                <h2 className="text-3xl tracking-[0.25em] text-neutral-800">FEATURED</h2>
                <p className="mt-3 text-[#B08A3C] tracking-[0.3em] text-sm">
                    Selected for you
                </p>
            </div>

            {featured.length === 0 ? (
                <div className="text-center text-sm text-neutral-500">
                    No products found.
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-10">
                    {featured.map((p) => (
                        <div
                            key={p?._id || p?.id}
                            className="group border border-neutral-200 rounded-md overflow-hidden hover:shadow-md transition-all duration-500 bg-white"
                        >
                            <div className="relative bg-neutral-50">
                                <div className="aspect-3/4">
                                    <img
                                        src={safeImg(p)}
                                        alt={p?.name}
                                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                                        loading="lazy"
                                        onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
                                    />
                                </div>

                                <div className="absolute top-4 left-4">
                                    <span className="text-[11px] tracking-[0.25em] px-3 py-1 bg-white/95 border border-neutral-200 rounded-full text-neutral-700">
                                        {p?.isFeatured ? "FEATURED" : (p?.category || "NIYOR")}
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                    <Link
                                        to={`/shop/${p?._id}`}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm tracking-wide border border-[#B08A3C] text-[#B08A3C] bg-white hover:bg-[#B08A3C] hover:text-white transition-all duration-300 rounded-md"
                                    >
                                        View Details <FiArrowRight />
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6 text-center space-y-2">
                                <h3 className="text-neutral-800 text-sm tracking-wide line-clamp-1">
                                    {p?.name}
                                </h3>
                                <p className="text-[#B08A3C] font-medium">
                                    ৳ {safePrice(p).toLocaleString("en-BD")}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default FeaturedProducts;