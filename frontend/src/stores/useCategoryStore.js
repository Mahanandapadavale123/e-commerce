import { create } from "zustand";
import axios from "../lib/axios";
import toast from "react-hot-toast";

export const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("/categories");
      set({ categories: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error("Failed to fetch categories");
    }
  },

  createCategory: async (data) => {
    set({ loading: true });
    try {
      const res = await axios.post("/categories", data);
      set((state) => ({
        categories: [...state.categories, res.data],
        loading: false,
      }));
      toast.success("Category created!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to create category");
      throw error;
    }
  },

  updateCategory: async (id, data) => {
    set({ loading: true });
    try {
      const res = await axios.put(`/categories/${id}`, data);
      set((state) => ({
        categories: state.categories.map((c) => (c._id === id ? res.data : c)),
        loading: false,
      }));
      toast.success("Category updated!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to update category");
      throw error;
    }
  },

  deleteCategory: async (id) => {
    try {
      await axios.delete(`/categories/${id}`);
      set((state) => ({
        categories: state.categories.filter((c) => c._id !== id),
      }));
      toast.success("Category deleted!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete category");
    }
  },
}));
