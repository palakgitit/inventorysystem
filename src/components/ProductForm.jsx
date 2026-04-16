import React from "react";

export default function ProductForm() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-2xl  shadow-xl max-w-md">
                <h2 className="text-4xl font-bold text-center mb-6 font-semibold">Add Product</h2>

                <form className="space-y-5 p-4">

                    <div className="w-full">
                        <label className="block mb-1 text-sm">Name</label>
                        <input
                            type="text"
                            placeholder="Enter product name"
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block mb-1 text-sm">Image URL</label>
                        <input
                            type="text"
                            placeholder="Paste image link"
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block mb-1 text-sm">Price</label>
                        <input
                            type="number"
                            placeholder="Enter price"
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block mb-1 text-sm">Quantity</label>
                        <input
                            type="number"
                            placeholder="Enter quantity"
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block mb-1 text-sm">Category</label>
                        <input
                            type="text"
                            placeholder="Enter category"
                            className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-pink-300 hover:bg-pink-400 text-white font-semibold rounded-lg transition"
                    >
                        Add Product
                    </button>

                </form>
            </div>
        </div>
    );
}