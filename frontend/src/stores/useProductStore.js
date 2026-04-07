import { create } from "zustand";
import axios from "../lib/axios";
import toast from "react-hot-toast";

export const useProductStore = create((set) => ({
  products: [],
  loading: false,

  fetchProducts: async (filters = {}) => {
    set({ loading: true });
    try {
      const params = new URLSearchParams();
      if (filters.catId) params.append("catId", filters.catId);
      if (filters.subcatId) params.append("subcatId", filters.subcatId);
      if (filters.collectionId) params.append("collectionId", filters.collectionId);
      if (filters.isFeatured !== undefined) params.append("isFeatured", filters.isFeatured);

      const res = await axios.get(`/products?${params.toString()}`);
      set({ products: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error("Failed to fetch products");
    }
  },

  createProduct: async (data) => {
    set({ loading: true });
    try {
      const res = await axios.post("/products", data);
      set((state) => ({
        products: [...state.products, res.data],
        loading: false,
      }));
      toast.success("Product created!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to create product");
      throw error;
    }
  },

  updateProduct: async (id, data) => {
    set({ loading: true });
    try {
      const res = await axios.put(`/products/${id}`, data);
      set((state) => ({
        products: state.products.map((p) => (p._id === id ? res.data : p)),
        loading: false,
      }));
      toast.success("Product updated!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to update product");
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      await axios.delete(`/products/${id}`);
      set((state) => ({
        products: state.products.filter((p) => p._id !== id),
      }));
      toast.success("Product deleted!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  },
}));
