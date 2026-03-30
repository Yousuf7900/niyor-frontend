import useProducts from "../../hooks/useProducts";
import img from '../../../public/Niyorlogo.png';
import { Link } from "react-router";
import { useMemo } from "react";
const FALLBACK_IMG = img;

const TopSellingProducts = () => {
    const [products] = useProducts();

    const safeImg = (p) => {
        return p?.images?.[0] || FALLBACK_IMG;
    };

    const safePrice = (p) => {
        return Number(p?.discountPrice ?? p?.price ?? 0);
    };

    // BEST SELLERS: sort by soldQty desc, take 4
    const topSellingProducts = useMemo(() => {
        const arr = [...(products || [])];
        arr.sort((a, b) => (b?.soldQty || 0) - (a?.soldQty || 0));
        return arr.slice(0, 4);
    }, [products]);

    return (
        <section className="max-w-7xl mx-auto px-4 py-20">
            <div className="flex items-end justify-between gap-4 mb-10">
                <div>
                    <h2 className="text-2xl tracking-[0.18em] text-neutral-800">
                        TOP SELLING PRODUCTS
                    </h2>
                    <p className="mt-2 text-neutral-500 text-sm">
                        Top-selling products our customers love the most
                    </p>
                </div>

                <Link to="/shop" className="text-[#B08A3C] text-sm hover:opacity-80 transition">
                    View All Products→
                </Link>
            </div>

            {topSellingProducts.length === 0 ? (
                <div className="text-center text-sm text-neutral-500">
                    No top-selling products available at the moment.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {topSellingProducts.map((p) => (
                        <Link
                            key={p?._id || p?.id}
                            to={`/shop/${p?._id || p?.id}`}
                            className="border border-neutral-200 rounded-md overflow-hidden bg-white hover:shadow-md transition-all duration-500 block"
                        >
                            <div className="bg-neutral-50">
                                <div className="aspect-3/4">
                                    <img
                                        src={safeImg(p)}
                                        alt={p?.name}
                                        className="w-full h-full object-contain"
                                        loading="lazy"
                                        onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
                                    />
                                </div>
                            </div>
                            <div className="p-5 text-center space-y-2">
                                <p className="text-neutral-800 text-sm tracking-wide line-clamp-1">
                                    {p?.name}
                                </p>
                                <p className="text-[#B08A3C] font-medium">
                                    ৳ {safePrice(p).toLocaleString("en-BD")}
                                </p>

                                <p className="text-[11px] tracking-[0.2em] text-neutral-400">
                                    SOLD • {typeof p?.soldQty === "number" ? p.soldQty : "—"} UNITS
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
};

export default TopSellingProducts;