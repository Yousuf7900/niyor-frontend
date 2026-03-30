import fallbackImg from '../../public/Niyorlogo.png';

export const FALLBACK_IMG = fallbackImg;

export const getProductImage = (product) => {
    const img = product?.images?.[0];
    return img && img.trim() !== "" ? img : FALLBACK_IMG;
};

export const getFinalPrice = (product) => {
    const price = Number(product?.price ?? 0);
    const discount = Number(product?.discountPrice ?? 0);

    return discount > 0 && discount < price ? discount : price;
};

export const isProductInStock = (product) => {
    return product?.inStock && (product?.stockQty ?? 0) > 0;
};

export const hasDiscountPrice = (product) => {
    const price = Number(product?.price ?? 0);
    const discount = Number(product?.discountPrice ?? 0);

    return discount > 0 && discount < price;
};

export const getSoldText = (product) => {
    return typeof product?.soldQty === "number"
        ? `${product.soldQty} sold`
        : "0 sold";
};