import useProducts from "../../hooks/useProducts";
import img from '../../../public/Niyorlogo.png'
import { Link } from "react-router";
import { FiArrowRight } from "react-icons/fi";
const FALLBACK_IMG = img;

const HeroProduct = () => {

    const [products] = useProducts();

    const safeImg = (p) => {
        return p?.images?.[0] || FALLBACK_IMG;
    };

    const safePrice = (p) => {
        return Number(p?.discountPrice ?? p?.price ?? 0);
    };

    const heroProduct = products?.find((p) => p?.isFeatured) || products?.[0] || null;

    return (
        <section className="max-w-7xl mx-auto px-4 pt-10 pb-16">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
                {/* Text */}
                <div className="order-2 lg:order-1">
                    <p className="text-[#B08A3C] tracking-[0.35em] text-sm">
                        NIYOR | নিওর
                    </p>

                    <h1 className="mt-5 text-4xl md:text-5xl font-light tracking-[0.18em] text-neutral-900 leading-tight">
                        Redefining <br className="hidden md:block" />
                        Bengali Elegance
                    </h1>

                    <p className="mt-6 text-neutral-600 max-w-xl leading-relaxed">
                        Premium Panjabi crafted with heritage-inspired fabrics and modern
                        minimal design—made for everyday grace and special moments.
                    </p>

                    <p className="mt-3 text-neutral-500 leading-relaxed">
                        ঐতিহ্য, রুচি এবং আধুনিকতার মিশেলে—আপনার জন্য নিওরের বিশেষ
                        পান্জাবি সংগ্রহ।
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/shop"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-[#B08A3C] text-[#B08A3C] hover:bg-[#B08A3C] hover:text-white transition-all duration-300 text-sm tracking-wide rounded-md"
                        >
                            Explore Collection <FiArrowRight />
                        </Link>

                        <Link
                            to="/about"
                            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-neutral-200 text-neutral-700 hover:border-[#B08A3C] hover:text-[#B08A3C] transition-all duration-300 text-sm tracking-wide rounded-md"
                        >
                            Our Story <FiArrowRight />
                        </Link>
                    </div>

                    {/* Trust strip */}
                    <div className="mt-10 grid grid-cols-3 gap-4 text-center">
                        <div className="border border-neutral-200 rounded-md py-4">
                            <p className="text-neutral-900 text-sm tracking-wide">Premium</p>
                            <p className="text-neutral-500 text-xs mt-1">Fabrics</p>
                        </div>
                        <div className="border border-neutral-200 rounded-md py-4">
                            <p className="text-neutral-900 text-sm tracking-wide">Minimal</p>
                            <p className="text-neutral-500 text-xs mt-1">Design</p>
                        </div>
                        <div className="border border-neutral-200 rounded-md py-4">
                            <p className="text-neutral-900 text-sm tracking-wide">BD</p>
                            <p className="text-neutral-500 text-xs mt-1">Crafted</p>
                        </div>
                    </div>
                </div>

                {/* Hero Image (dynamic) */}
                <div className="order-1 lg:order-2">
                    <div className="relative overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
                        <div className="aspect-3/4">
                            <img
                                src={heroProduct ? safeImg(heroProduct) : FALLBACK_IMG}
                                alt={heroProduct?.name || "NIYOR Hero"}
                                className="w-full h-full object-contain"
                            />
                        </div>

                        {/* subtle overlay badge */}
                        <div className="absolute top-4 left-4">
                            <span className="text-[11px] tracking-[0.25em] px-3 py-1 bg-white/95 border border-neutral-200 rounded-full text-neutral-700">
                                NEW DROP
                            </span>
                        </div>

                        {/* Optional small label (keeps design clean) */}
                        {heroProduct?.name && (
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="bg-white/90 border border-neutral-200 rounded-md px-4 py-3">
                                    <p className="text-xs tracking-[0.22em] text-neutral-500">
                                        FEATURED
                                    </p>
                                    <p className="text-sm tracking-wide text-neutral-800 line-clamp-1 mt-1">
                                        {heroProduct.name}
                                    </p>
                                    <p className="text-[#B08A3C] text-sm mt-1 font-medium">
                                        ৳ {safePrice(heroProduct).toLocaleString("en-BD")}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroProduct;