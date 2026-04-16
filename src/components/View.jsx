import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchProducts,
    deleteProduct,
} from "../features/inventory/inventorySlice";

export default function View() {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.inventory);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="p-6">
            <table className="w-full border">
                <thead className="bg-pink-300 text-pink-900 text-white border-hidden">
                    <tr className="h-20 ">
                        <th >Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody className="border-hidden ">
                    {products.map((p) => (
                        <tr key={p.id} className="text-center h-20  ">
                            <td >
                                <img src={p.image} className="w-16 h-16 mx-auto" />
                            </td>
                            <td>{p.name}</td>
                            <td>${p.price}</td>
                            <td>{p.quantity}</td>
                            <td>
                                <button
                                    onClick={() => dispatch(deleteProduct(p.id))}
                                    className="delete-btn"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}