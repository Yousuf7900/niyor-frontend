import { useNavigate } from "react-router";
import useAxiosPublic from "./useAxiosPublic";
import useAuth from "./useAuth";
import useCartCount from "./useCartCount";
import { useRef } from "react";
import { getFinalPrice, getProductImage } from "../utils/productHelpers";
import Swal from "sweetalert2";

const useCartActions = () => {
    const navigate = useNavigate();
    const axiosPublic = useAxiosPublic();
    const { user } = useAuth();
    const { refetchCartCount } = useCartCount();

    const busyRef = useRef(false);

    const askForSize = async (product) => {
        const sizes = Array.isArray(product?.sizes) ? product.sizes.filter(Boolean) : [];
        if (!sizes.length) {
            return { ok: true, size: null };
        }

        const inputOptions = sizes.reduce((acc, size) => {
            acc[String(size)] = String(size);
            return acc;
        }, {});

        const result = await Swal.fire({
            title: "Select Size",
            text: "Please choose a size to continue",
            input: "select",
            inputOptions,
            inputPlaceholder: "Choose a size",
            showCancelButton: true,
            confirmButtonText: "Continue",
            confirmButtonColor: "#B08A3C",
            cancelButtonColor: "#999",
            inputValidator: (value) => {
                if (!value) {
                    return "Size is required";
                }
                return null;
            },
        });

        if (!result.isConfirmed) {
            return { ok: false, size: null };
        }
        return { ok: true, size: result.value };
    };

    const ensureLogin = async () => {
        if (user?.email) return true;
        const result = await Swal.fire({
            icon: "info",
            title: "Login required",
            text: "Please login to add items to your cart.",
            showCancelButton: true,
            confirmButtonText: "Login",
            confirmButtonColor: "#B08A3C"
        });
        if (result.isConfirmed) {
            navigate('/login');
        }
        return false;
    };

    const createCartPayload = (product, size) => {
        return {
            email: user?.email,
            uid: user?.uid || null,
            productId: product?._id,
            name: product?.name,
            price: getFinalPrice(product),
            qty: 1,
            size,
            image: getProductImage(product) || null
        };
    };

    const addToCartApi = async (product, size) => {
        const payload = createCartPayload(product, size);
        try {
            await axiosPublic.post('/api/v1/cart', payload);
            await refetchCartCount();

            await Swal.fire({
                icon: "success",
                title: "Added to cart",
                text: `${product?.name}${size ? ` (Size: ${size})` : ""}`,
                timer: 1200,
                showConfirmButton: false
            });
            return true;
        } catch (error) {
            console.log(error);
            await Swal.fire({
                icon: "error",
                title: "Failed",
                text: "Could not add to cart",
                confirmButtonColor: "#B08A3C"
            })
            return false;
        }
    };

    const handleCartAction = async (product, goToCart = false) => {
        if (busyRef.current) return;
        busyRef.current = true;

        try {
            const loggedIn = await ensureLogin();
            if (!loggedIn) return;

            const { ok, size } = await askForSize(product);
            if (!ok) return;
            const success = await addToCartApi(product, size);
            if (success && goToCart) {
                navigate('/cart');
            }
        } finally {
            busyRef.current = false;
        }
    };

    const handleBuyNow = async (product) => {
        await handleCartAction(product, true);
    };

    const handleAddToCart = async (product) => {
        await handleCartAction(product, false);
    };

    return { handleBuyNow, handleAddToCart };
};

export default useCartActions;