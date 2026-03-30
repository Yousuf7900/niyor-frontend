import { Helmet } from "react-helmet-async";
import useProducts from "../hooks/useProducts";
// import useCartActions from "../hooks/useCartActions";
import ProductCard from "../components/ShopComponents/ProductCard";

const Shop = () => {
    const [products] = useProducts();
    // const { handleBuyNow, handleAddToCart } = useCartActions();

    return (
        <div className="max-w-7xl mx-auto px-4 py-20">
            <Helmet>
                <title>NIYOR | নিওর - SHOP</title>
            </Helmet>

            <div className="text-center mb-16">
                <h1 className="text-4xl tracking-[0.25em] text-neutral-800">
                    PANJABI COLLECTION
                </h1>
                <p className="mt-3 text-[#B08A3C] tracking-[0.3em] text-sm">
                    NIYOR | নিওর
                </p>
                <p className="mt-5 text-neutral-600 text-sm max-w-2xl mx-auto">
                    Premium Panjabi inspired by heritage—minimal, breathable, and crafted
                    for everyday elegance.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
                {products.map((product) => (
                    <ProductCard
                        key={product?._id}
                        product={product}
                        // onBuyNow={handleBuyNow}
                        // onAddToCart={handleAddToCart}
                    />
                ))}
            </div>

            <div className="mt-16 text-center text-sm text-neutral-500">
                Showing <span className="text-neutral-700">{products.length}</span> items
            </div>
        </div>
    );
};

export default Shop;