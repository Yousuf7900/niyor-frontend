import { Link } from 'react-router';
import { FiShoppingBag } from 'react-icons/fi';
import { FALLBACK_IMG, getFinalPrice, getProductImage, getSoldText, hasDiscountPrice, isProductInStock } from '../../utils/productHelpers';

const ProductCard = ({ product, onBuyNow, onAddToCart }) => {
    
    const image = getProductImage(product);
    const inStock = isProductInStock(product);
    const finalPrice = getFinalPrice(product);
    const hasDiscount = hasDiscountPrice(product);

    return (
        <div className="group border border-neutral-200 rounded-md overflow-hidden bg-white hover:shadow-md transition-shadow duration-500">
            <Link to={`/shop/${product?._id}`} className="block">
                <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
                    <img
                        src={image}
                        alt={product?.name}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        loading="lazy"
                        onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG;
                        }}
                    />

                    <div className="absolute top-4 left-4">
                        <span className="text-[11px] tracking-[0.25em] px-3 py-1 bg-white/95 border border-neutral-200 rounded-full text-neutral-700">
                            {product?.category}
                        </span>
                    </div>

                    {!inStock && (
                        <div className="absolute top-4 right-4">
                            <span className="text-[11px] tracking-[0.25em] px-3 py-1 bg-white/95 border border-neutral-200 rounded-full text-neutral-500">
                                OUT OF STOCK
                            </span>
                        </div>
                    )}
                </div>
            </Link>

            <div className="p-6 text-center">
                <Link to={`/shop/${product?._id}`} className="block">
                    <h2 className="text-neutral-800 text-sm tracking-wide line-clamp-1 hover:text-[#B08A3C] transition-colors">
                        {product?.name}
                    </h2>
                </Link>

                <div className="mt-2 flex items-center justify-center gap-2">
                    <p className="text-[#B08A3C] font-medium">
                        ৳ {finalPrice.toLocaleString("en-BD")}
                    </p>

                    {hasDiscount && (
                        <p className="text-xs text-neutral-400 line-through">
                            ৳ {Number(product?.price).toLocaleString("en-BD")}
                        </p>
                    )}
                </div>

                <div className="mt-4 flex items-center justify-center gap-3 text-[11px] tracking-[0.2em] text-neutral-400">
                    <span>
                        {inStock
                            ? `IN STOCK • ${product?.stockQty} AVAILABLE`
                            : "CURRENTLY UNAVAILABLE"}
                    </span>

                    <span className="w-1 h-1 rounded-full bg-neutral-300" />

                    <span>{getSoldText(product)}</span>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                        onClick={() => onBuyNow(product)}
                        disabled={!inStock}
                        className="w-full px-4 py-3 text-sm tracking-wide rounded-md border border-[#B08A3C] text-white bg-[#B08A3C] hover:opacity-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {inStock ? "Buy Now" : "Out of Stock"}
                    </button>

                    <button
                        onClick={() => onAddToCart(product)}
                        disabled={!inStock}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm tracking-wide rounded-md border border-[#B08A3C] text-[#B08A3C] bg-white hover:bg-[#B08A3C] hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FiShoppingBag />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;