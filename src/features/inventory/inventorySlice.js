import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../firebase/firebaseConfig";
import { ref, push, set, get, remove } from "firebase/database";


export const fetchProducts = createAsyncThunk(
    "inventory/fetchProducts",
    async () => {
        const snapshot = await get(ref(db, "products"));
        const data = snapshot.val();

        if (!data) return [];

        return Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
        }));
    }
);


export const addProduct = createAsyncThunk(
    "inventory/addProduct",
    async (product) => {
        const newRef = push(ref(db, "products"));
        await set(newRef, product);

        return { id: newRef.key, ...product };
    }
);


export const deleteProduct = createAsyncThunk(
    "inventory/deleteProduct",
    async (id) => {
        await remove(ref(db, `products/${id}`));
        return id;
    }
);

export const editProduct = (product) => ({
    type: "inventory/editProduct",
    payload: product,
});

const inventorySlice = createSlice({
    name: "inventory",
    initialState: {
        products: [],
        loading: false,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.products.push(action.payload);
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter(
                    (p) => p.id !== action.payload
                );
            });
    },
});

export default inventorySlice.reducer;