import { create } from "zustand";
import axios from "../lib/axios";
import toast from "react-hot-toast";

export const useSubcatStore = create((set) => ({
  subcategories: [],
  loading: false,

  fetchSubcategories: async (catId) => {
    set({ loading: true });
    try {
      const url = catId ? `/subcategories?catId=${catId}` : "/subcategories";
      const res = await axios.get(url);
      set({ subcategories: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error("Failed to fetch subcategories");
    }
  },

  createSubcategory: async (data) => {
    set({ loading: true });
    try {
      const res = await axios.post("/subcategories", data);
      set((state) => ({
        subcategories: [...state.subcategories, res.data],
        loading: false,
      }));
      toast.success("Subcategory created!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to create subcategory");
      throw error;
    }
  },

  updateSubcategory: async (id, data) => {
    set({ loading: true });
    try {
      const res = await axios.put(`/subcategories/${id}`, data);
      set((state) => ({
        subcategories: state.subcategories.map((s) => (s._id === id ? res.data : s)),
        loading: false,
      }));
      toast.success("Subcategory updated!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to update subcategory");
      throw error;
    }
  },

  deleteSubcategory: async (id) => {
    try {
      await axios.delete(`/subcategories/${id}`);
      set((state) => ({
        subcategories: state.subcategories.filter((s) => s._id !== id),
      }));
      toast.success("Subcategory deleted!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete subcategory");
    }
  },
}));
