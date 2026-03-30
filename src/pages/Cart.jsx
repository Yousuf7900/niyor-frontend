import { useEffect, useMemo, useState } from "react";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight } from "react-icons/fi";
import FallBackImg from '../../public/Niyorlogo.png'
import { Link } from "react-router";
import Swal from "sweetalert2";
import useAxiosPublic from "../hooks/useAxiosPublic";
import useAuth from "../hooks/useAuth";
import useCartCount from "../hooks/useCartCount";

const FALLBACK_IMG = FallBackImg;

const Cart = () => {
    const axiosPublic = useAxiosPublic();
    const { user } = useAuth();
    const { refetchCartCount } = useCartCount();

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        if (!user?.email) {
            setCartItems([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const res = await axiosPublic.get(`/api/v1/cart?email=${user.email}`);
            setCartItems(Array.isArray(res.data?.data) ? res.data?.data : []);
        } catch (e) {
            console.log(e);
            setCartItems([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.email]);

    const subtotal = useMemo(() => {
        return cartItems.reduce(
            (sum, i) => sum + Number(i.price || 0) * Number(i.qty || 0),
            0
        );
    }, [cartItems]);

    const shipping = cartItems.length ? 100 : 0;
    const total = subtotal + shipping;

    const updateQty = async (itemId, newQty) => {
        const q = Number(newQty);
        if (Number.isNaN(q) || q < 1) return;

        // optimistic UI
        setCartItems((prev) =>
            prev.map((it) => (it._id === itemId ? { ...it, qty: q } : it))
        );

        try {
            await axiosPublic.patch(`/api/v1/cart/${itemId}`, { qty: q });
            await refetchCartCount();
        } catch (e) {
            console.log(e);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Could not update quantity.",
                confirmButtonColor: "#B08A3C",
            });
            fetchCart(); // rollback
        }
    };

    const incItem = (item) => updateQty(item._id, Number(item.qty || 1) + 1);
    const decItem = (item) => updateQty(item._id, Number(item.qty || 1) - 1);

    const removeItem = async (itemId) => {
        const r = await Swal.fire({
            icon: "warning",
            title: "Remove item?",
            text: "This will remove the product from your cart.",
            showCancelButton: true,
            confirmButtonText: "Remove",
            confirmButtonColor: "#B08A3C",
        });

        if (!r.isConfirmed) return;

        // optimistic UI
        const prev = cartItems;
        setCartItems((p) => p.filter((it) => it._id !== itemId));

        try {
            await axiosPublic.delete(`/api/v1/cart/${itemId}`);
            await refetchCartCount();
        } catch (e) {
            console.log(e);
            setCartItems(prev);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Could not remove item.",
                confirmButtonColor: "#B08A3C",
            });
        }
    };

    const clearCart = async () => {
        if (!user?.email) return;

        const r = await Swal.fire({
            icon: "warning",
            title: "Clear cart?",
            text: "All items will be removed.",
            showCancelButton: true,
            confirmButtonText: "Clear",
            confirmButtonColor: "#B08A3C",
        });

        if (!r.isConfirmed) return;

        try {
            await axiosPublic.delete(`/api/v1/cart/clear?email=${user.email}`);
            setCartItems([]);
            await refetchCartCount();
        } catch (e) {
            console.log(e);
            Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Could not clear cart.",
                confirmButtonColor: "#B08A3C",
            });
        }
    };

    if (!user?.email) {
        return (
            <div className="bg-white">
                <div className="max-w-7xl mx-auto px-4 py-10 text-center">
                    <h1 className="text-2xl tracking-[0.22em] text-neutral-800">CART</h1>
                    <p className="mt-3 text-sm text-neutral-500">
                        Please login to see your cart.
                    </p>
                    <Link
                        to="/login"
                        className="mt-6 inline-flex items-center justify-center px-5 py-3 rounded-md bg-[#B08A3C] text-white text-sm"
                    >
                        Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 py-10">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl md:text-3xl tracking-[0.22em] text-neutral-800">
                        CART
                    </h1>
                    <p className="mt-2 text-[#B08A3C] tracking-[0.28em] text-xs">
                        NIYOR | নিওর
                    </p>
                </div>

                {loading ? (
                    <div className="text-sm text-neutral-500">Loading cart...</div>
                ) : cartItems.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-sm text-neutral-500">Your cart is empty.</p>
                        <Link
                            to="/shop"
                            className="mt-5 inline-flex text-sm text-neutral-700 hover:text-[#B08A3C] transition-colors"
                        >
                            Continue Shopping →
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* Items */}
                        <div className="lg:col-span-8">
                            <div className="hidden md:grid grid-cols-12 text-xs tracking-[0.2em] text-neutral-500 pb-3">
                                <div className="col-span-6">PRODUCT</div>
                                <div className="col-span-2 text-center">QTY</div>
                                <div className="col-span-3 text-right">TOTAL</div>
                                <div className="col-span-1 text-right"> </div>
                            </div>

                            <div className="space-y-3">
                                {cartItems.map((item) => (
                                    <div
                                        key={item._id}
                                        className="border border-neutral-200 rounded-md px-3 py-3 md:py-2 bg-white hover:border-[#B08A3C] transition-colors"
                                    >
                                        <div className="grid grid-cols-12 items-center gap-3">
                                            <div className="col-span-12 md:col-span-6 flex items-center gap-3">
                                                <div className="w-14 h-16 md:w-12 md:h-14 rounded-md border border-neutral-200 bg-neutral-50 overflow-hidden flex items-center justify-center shrink-0">
                                                    <img
                                                        src={item.image || FALLBACK_IMG}
                                                        alt={item.name}
                                                        className="w-full h-full object-contain"
                                                        onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
                                                    />
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-sm text-neutral-800 tracking-wide truncate">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-neutral-500 truncate">
                                                        {item.size ? `Size: ${item.size} • ` : ""}
                                                        ৳ {Number(item.price || 0).toLocaleString("en-BD")}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="col-span-7 md:col-span-2 flex md:justify-center">
                                                <div className="inline-flex items-center border border-neutral-200 rounded-md overflow-hidden">
                                                    <button
                                                        type="button"
                                                        onClick={() => decItem(item)}
                                                        disabled={Number(item.qty || 1) <= 1}
                                                        className="px-2.5 py-2 text-neutral-600 hover:text-[#B08A3C] transition-colors disabled:opacity-40"
                                                        aria-label="Decrease quantity"
                                                    >
                                                        <FiMinus />
                                                    </button>

                                                    <span className="px-3 py-2 text-sm text-neutral-700 border-x border-neutral-200">
                                                        {item.qty}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() => incItem(item)}
                                                        className="px-2.5 py-2 text-neutral-600 hover:text-[#B08A3C] transition-colors"
                                                        aria-label="Increase quantity"
                                                    >
                                                        <FiPlus />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="col-span-4 md:col-span-3 text-right">
                                                <p className="text-sm font-medium text-[#B08A3C]">
                                                    ৳{" "}
                                                    {(
                                                        Number(item.price || 0) * Number(item.qty || 0)
                                                    ).toLocaleString("en-BD")}
                                                </p>
                                                <p className="md:hidden text-[11px] text-neutral-500">total</p>
                                            </div>

                                            <div className="col-span-1 text-right">
                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(item._id)}
                                                    className="text-neutral-400 hover:text-[#B08A3C] transition-colors"
                                                    aria-label="Remove item"
                                                >
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-center justify-between mt-6">
                                <Link
                                    to="/shop"
                                    className="text-sm text-neutral-600 hover:text-[#B08A3C] transition-colors"
                                >
                                    ← Continue Shopping
                                </Link>

                                <button
                                    type="button"
                                    onClick={clearCart}
                                    className="text-sm text-neutral-600 hover:text-[#B08A3C] transition-colors"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-4">
                            <div className="border border-neutral-200 rounded-md p-5 bg-neutral-50 sticky top-5">
                                <h2 className="text-base tracking-wide text-neutral-800">Summary</h2>

                                <div className="mt-4 space-y-2 text-sm">
                                    <div className="flex justify-between text-neutral-600">
                                        <span>Subtotal</span>
                                        <span>৳ {subtotal.toLocaleString("en-BD")}</span>
                                    </div>

                                    <div className="flex justify-between text-neutral-600">
                                        <span>Shipping</span>
                                        <span>৳ {shipping.toLocaleString("en-BD")}</span>
                                    </div>

                                    <div className="h-px bg-neutral-200 my-2" />

                                    <div className="flex justify-between text-neutral-800 font-medium">
                                        <span>Total</span>
                                        <span className="text-[#B08A3C]">
                                            ৳ {total.toLocaleString("en-BD")}
                                        </span>
                                    </div>
                                </div>

                                <p className="mt-4 text-xs text-neutral-500">
                                    Payment: <span className="text-neutral-700">COD</span>
                                </p>

                                <Link
                                    to="/checkout"
                                    className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#B08A3C] text-[#B08A3C] bg-white hover:bg-[#B08A3C] hover:text-white transition-all duration-300 rounded-md text-sm tracking-wide"
                                >
                                    Checkout <FiArrowRight />
                                </Link>

                                <p className="mt-3 text-center text-xs text-neutral-500">
                                    Delivery details in next step
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-10 text-center text-xs text-neutral-500">
                    Items: <span className="text-neutral-700">{cartItems.length}</span>
                </div>
            </div>
        </div>
    );
};

export default Cart;