import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { FALLBACK_IMG } from "../../utils/productHelpers";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { FiArrowLeft, FiHeart, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const { user } = useAuth();


    const [product, setProduct] = useState(null);
    const [activeImg, setActiveImg] = useState(0);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchProduct = async () => {
            try {
                setLoading(true);

                const res = await axiosPublic.get(`/api/v1/products/${id}`);
                if (isMounted) {
                    setProduct(res.data);
                    setActiveImg(0);
                    setSelectedSize("");
                    setQuantity(1);
                }
            } catch (error) {
                console.log(error);
                if (isMounted) {
                    setProduct(null);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };
        fetchProduct();

        return () => {
            isMounted = false;
        };

    }, [id, axiosPublic]);

    // Product Images
    let images = [FALLBACK_IMG];
    if (product && product.images && product.images.length > 0) {
        images = product.images.filter(Boolean);
    }

    // Product Size
    const sizes = useMemo(() => {
        const size = product?.sizes;
        return Array.isArray(size) ? size : [];
    }, [product]);

    // Product Stock
    const stock = Number(product?.stockQty ?? 0);
    const inStock = stock > 0;

    // Product Price
    const price = Number(product?.price ?? 0);

    // Product DiscountPrice
    let discountPrice = null;
    if (product?.discountPrice !== null && product?.discountPrice !== undefined && product?.discountPrice !== "") {
        discountPrice = Number(product?.discountPrice);
    }

    // Product has discount
    const hasDiscount = discountPrice !== null && discountPrice > 0 && discountPrice < price;

    // Product Final Price
    const finalPrice = hasDiscount ? discountPrice : price;
    const originalPrice = hasDiscount ? price : null;

    // Quantity logic
    let maxQuantity = stock;
    if (maxQuantity > 20) {
        maxQuantity = 20;
    }
    if (maxQuantity < 1) {
        maxQuantity = 1;
    }

    // Quantity increment
    const incrementQuantity = () => {
        setQuantity(prev => {
            const newQuantity = prev + 1;
            return newQuantity > maxQuantity ? maxQuantity : newQuantity;
        })
    };
    const decrementQuantity = () => {
        setQuantity(prev => {
            const newQuantity = prev - 1;
            return newQuantity < 1 ? 1 : newQuantity;
        });
    };

    // Validation before cart
    const validateForCart = () => {
        if (!stock) {
            Swal.fire({
                icon: 'warning',
                title: "Out of stock",
                text: "This product is currently unavailable.",
                confirmButtonColor: "#B08A3C",
            });
            return false;
        }

        if (sizes.length > 0 && !selectedSize) {
            Swal.fire({
                icon: "warning",
                title: "Select size",
                text: "Please select a size to continue.",
                confirmButtonColor: "#B08A3C",
            });
            return false;
        }

        if (stock && quantity > stock) {
            Swal.fire({
                icon: "warning",
                title: "Not enough stock",
                text: `Only ${stock} available.`,
                confirmButtonColor: "#B08A3C",
            });
            return false;
        }
        return true;
    };



    // Need to review code from here 

    // add to cart api
    const addToCartAPI = async () => {
        const isValid = validateForCart();
        if (!isValid) {
            return { ok: false };
        }

        if (!user?.email) {
            await Swal.fire({
                icon: "info",
                title: "Login required",
                text: "Please login to continue.",
                confirmButtonColor: "#B08A3C",
            });

            navigate("/login");
            return { ok: false };
        }

        const payload = {
            email: user.email,
            uid: user.uid || user?.providerData?.[0]?.uid || null,
            productId: product?._id,
            name: product?.name,
            price: finalPrice,
            qty: quantity,
            size: sizes.length > 0 ? selectedSize : null,
            image: images[0] || FALLBACK_IMG,
        };

        try {
            if (adding) {
                return { ok: false };
            }

            setAdding(true);

            const res = await axiosPublic.post("/api/v1/cart", payload);

            return {
                ok: true,
                data: res.data,
            };
        } catch (error) {
            console.log(error);

            Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Could not add to cart. Try again.",
                confirmButtonColor: "#B08A3C",
            });

            return { ok: false };
        } finally {
            setAdding(false);
        }
    };

    const handleAddToCart = async () => {
        const result = await addToCartAPI();

        if (!result.ok) {
            return;
        }

        const answer = await Swal.fire({
            icon: "success",
            title: "Added to cart",
            text: "What would you like to do next?",
            showCancelButton: true,
            confirmButtonText: "Go to cart",
            cancelButtonText: "Continue shopping",
            confirmButtonColor: "#B08A3C",
            cancelButtonColor: "#111827",
        });

        if (answer.isConfirmed) {
            navigate("/cart");
        }
    };

    const handleBuyNow = async () => {
        const result = await addToCartAPI();

        if (!result.ok) {
            return;
        }

        // navigate("/checkout?from=buynow"); //previous one.
        navigate("/cart"); //for now
    };

    // to here -> Careful about this.

    // Product wishlist -> coming soon.
    const handleWishlist = () => {
        Swal.fire({
            icon: "success",
            title: "Saved",
            text: "Wishlist feature coming soon...",
            confirmButtonColor: "#B08A3C",
        });
    };

    // Loading
    if (loading) {
        return (
            <div className="bg-white">
                <div className="max-w-5xl mx-auto px-4 py-10">
                    <div className="text-sm text-neutral-500">Loading...</div>
                </div>
            </div>
        );
    }

    // If no product found
    if (!product) {
        return (
            <div className="bg-white">
                <div className="max-w-5xl mx-auto px-4 py-10">
                    <p className="text-sm text-neutral-500">Product not found.</p>
                    <Link
                        to="/shop"
                        className="mt-4 inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-[#B08A3C] transition"
                    >
                        <FiArrowLeft /> Back to shop
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white">
            <div className="max-w-5xl mx-auto px-4 py-10">
                <div className="flex items-center justify-between gap-3">
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-[#B08A3C] transition"
                    >
                        <FiArrowLeft /> Back
                    </Link>

                    <span className="text-xs text-neutral-500">
                        {inStock ? `${stock} in stock` : "Out of stock"}
                    </span>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <div className="w-full aspect-square rounded-lg border border-neutral-200 bg-white overflow-hidden flex items-center justify-center">
                            <img
                                src={images[activeImg] || FALLBACK_IMG}
                                alt={product?.name || "Product"}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMG;
                                }}
                            />
                        </div>

                        <div className="mt-3 flex gap-2 overflow-x-auto">
                            {images.map((img, i) => (
                                <button
                                    key={img + i}
                                    type="button"
                                    onClick={() => setActiveImg(i)}
                                    className={`w-14 h-14 rounded-md overflow-hidden border shrink-0 ${i === activeImg
                                        ? "border-[#B08A3C]"
                                        : "border-neutral-200 hover:border-[#B08A3C]/60"
                                        }`}
                                >
                                    <img
                                        src={img}
                                        alt={`thumb-${i}`}
                                        className="w-full h-full object-cover bg-white"
                                        onError={(e) => {
                                            e.currentTarget.src = FALLBACK_IMG;
                                        }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h1 className="text-2xl font-semibold text-neutral-900 leading-snug">
                            {product?.name}
                        </h1>

                        <p className="mt-2 text-sm text-neutral-500">
                            {product?.category ? <span>{product.category}</span> : null}
                            {product?.sku ? (
                                <>
                                    <span className="mx-2 text-neutral-300">•</span>
                                    <span>SKU: {product.sku}</span>
                                </>
                            ) : null}
                        </p>

                        <div className="mt-5 flex items-end gap-3">
                            <p className="text-3xl font-semibold text-neutral-900">৳ {finalPrice}</p>
                            {originalPrice ? (
                                <p className="text-sm text-neutral-500 line-through">৳ {originalPrice}</p>
                            ) : null}
                        </div>

                        {sizes.length > 0 ? (
                            <div className="mt-6">
                                <p className="text-sm font-medium text-neutral-800">
                                    Select size <span className="text-red-500">*</span>
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {sizes.map((size) => {
                                        const isActive = selectedSize === size;

                                        return (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => setSelectedSize(size)}
                                                className={`px-4 py-2 rounded-md border text-sm transition ${isActive
                                                    ? "border-[#B08A3C] text-[#B08A3C]"
                                                    : "border-neutral-200 text-neutral-700 hover:border-[#B08A3C]/60"
                                                    }`}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : null}

                        <div className="mt-6">
                            <p className="text-sm font-medium text-neutral-800">Quantity</p>

                            <div className="mt-3 inline-flex items-center rounded-md border border-neutral-200 overflow-hidden">
                                <button
                                    type="button"
                                    onClick={decrementQuantity}
                                    disabled={quantity <= 1 || adding}
                                    className="w-11 h-11 inline-flex items-center justify-center text-neutral-700 hover:text-[#B08A3C] hover:bg-neutral-50 transition disabled:opacity-40"
                                >
                                    <FiMinus />
                                </button>

                                <div className="w-14 h-11 inline-flex items-center justify-center text-sm font-semibold text-neutral-900 border-x border-neutral-200">
                                    {quantity}
                                </div>

                                <button
                                    type="button"
                                    onClick={incrementQuantity}
                                    disabled={!inStock || quantity >= maxQuantity || adding}
                                    className="w-11 h-11 inline-flex items-center justify-center text-neutral-700 hover:text-[#B08A3C] hover:bg-neutral-50 transition disabled:opacity-40"
                                >
                                    <FiPlus />
                                </button>
                            </div>

                            <p className="mt-2 text-xs text-neutral-400">
                                Max {maxQuantity} {stock ? `• Stock: ${stock}` : " Out of Stock"}
                            </p>
                        </div>

                        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={handleBuyNow}
                                disabled={!inStock || adding}
                                className={`px-5 py-3 text-sm rounded-md transition ${inStock
                                    ? "bg-[#B08A3C] text-white hover:opacity-95"
                                    : "bg-neutral-200 text-neutral-500 cursor-not-allowed"
                                    }`}
                            >
                                {adding ? "Processing..." : "Buy Now"}
                            </button>

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={!inStock || adding}
                                className={`px-5 py-3 text-sm rounded-md border transition flex items-center justify-center gap-2 ${inStock
                                    ? "border-neutral-200 text-neutral-800 hover:border-[#B08A3C] hover:text-[#B08A3C]"
                                    : "border-neutral-200 text-neutral-400 cursor-not-allowed"
                                    }`}
                            >
                                <FiShoppingBag />
                                {adding ? "Adding..." : "Add to Cart"}
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleWishlist}
                            className="mt-3 w-full px-5 py-3 text-sm rounded-md border border-neutral-200 text-neutral-700 hover:border-[#B08A3C] hover:text-[#B08A3C] transition flex items-center justify-center gap-2"
                        >
                            <FiHeart />
                            Add to Wishlist
                        </button>

                        <div className="mt-8 border-t border-neutral-200 pt-6">
                            <p className="text-sm font-medium text-neutral-800">Description</p>
                            <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                                {product?.description || "No description available."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;