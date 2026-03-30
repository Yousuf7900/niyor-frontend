import { useQuery } from "@tanstack/react-query";
import useAuth from "./useAuth";
import useAxiosPublic from "./useAxiosPublic";

const useCartCount = () => {
    const axiosPublic = useAxiosPublic();
    const { user } = useAuth();

    const { data = 0, isLoading, refetch } = useQuery({
        queryKey: ["cartCount", user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosPublic.get(`/api/v1/cart?email=${user.email}`);
            const items = Array.isArray(res.data?.data) ? res.data?.data : [];
            return items.reduce((sum, item) => sum + Number(item.qty || 0), 0);
        }
    });
    return { cartCount: data, cartCountLoading: isLoading, refetchCartCount: refetch };
};

export default useCartCount;