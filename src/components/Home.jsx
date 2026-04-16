import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/inventory/inventorySlice";


export default function Home() {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.inventory);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const topProducts = products.slice(0, 6);

    return (
        <div className="p-6 min-h-screen">
            <h1 className="text-3xl font-bold text-center mb-6">
                Dashboard
            </h1>

            <div className="grid md:grid-cols-3 gap-6  ">
                {topProducts.map((p) => (
                    <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden !border-rose-600">

                        <img src={p.image} alt="" className="h-40 w-full object-cover" />

                        <div className="p-4">
                            <h3 className="font-semibold text-lg">{p.name}</h3>
                            <p className="text-sm text-gray-500">{p.description}</p>

                            <div className="flex justify-between mt-2">
                                <span className="text-purple-600 font-bold">${p.price}</span>
                                <span>Qty: {p.quantity}</span>
                            </div>

                            {p.quantity < 5 && (
                                <p className="text-red-500 text-sm mt-1">Low Stock</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}