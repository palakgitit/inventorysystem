import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/inventory/inventorySlice";

export default function ProductList() {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector(
        (state) => state.inventory
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const topProducts = products.slice(0, 6);

    if (loading) return <p className="text-center mt-4">Loading...</p>;
    if (error) return <p className="text-center text-red-500">{error}</p>;

    return (
        <div className="max-w-7xl mx-auto px-4">

            {/* Title */}
            <h2 className="text-2xl font-bold mb-6 text-center">
                Top Products
            </h2>

            {/* Card Container */}
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">

                {topProducts.map((p) => (
                    <div
                        key={p.id}
                        className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden"
                    >
                        {/* Image */}
                        {p.image && (
                            <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-40 object-cover"
                            />
                        )}

                        {/* Content */}
                        <div className="p-4 flex flex-col gap-2">
                            <h3 className="text-lg font-semibold">
                                {p.name}
                            </h3>

                            <p className="text-gray-500 text-sm line-clamp-2">
                                {p.description}
                            </p>

                            <div className="flex justify-between items-center mt-2">
                                <span className="font-bold text-purple-600">
                                    ${p.price}
                                </span>
                                <span className="text-sm text-gray-600">
                                    Qty: {p.quantity}
                                </span>
                            </div>

                            {/* Low Stock */}
                            {p.quantity < 5 && (
                                <span className="text-xs text-red-500 font-semibold">
                                    ⚠ Low Stock
                                </span>
                            )}
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}