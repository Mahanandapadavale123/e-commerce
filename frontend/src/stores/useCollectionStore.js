import { create } from "zustand";
import axios from "../lib/axios";
import toast from "react-hot-toast";

export const useCollectionStore = create((set) => ({
  collections: [],
  loading: false,

  fetchCollections: async (subcatId) => {
    set({ loading: true });
    try {
      const url = subcatId ? `/collections?subcatId=${subcatId}` : "/collections";
      const res = await axios.get(url);
      set({ collections: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      toast.error("Failed to fetch collections");
    }
  },

  createCollection: async (data) => {
    set({ loading: true });
    try {
      const res = await axios.post("/collections", data);
      set((state) => ({
        collections: [...state.collections, res.data],
        loading: false,
      }));
      toast.success("Collection created!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to create collection");
      throw error;
    }
  },

  updateCollection: async (id, data) => {
    set({ loading: true });
    try {
      const res = await axios.put(`/collections/${id}`, data);
      set((state) => ({
        collections: state.collections.map((c) => (c._id === id ? res.data : c)),
        loading: false,
      }));
      toast.success("Collection updated!");
    } catch (error) {
      set({ loading: false });
      toast.error(error.response?.data?.message || "Failed to update collection");
      throw error;
    }
  },

  deleteCollection: async (id) => {
    try {
      await axios.delete(`/collections/${id}`);
      set((state) => ({
        collections: state.collections.filter((c) => c._id !== id),
      }));
      toast.success("Collection deleted!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete collection");
    }
  },
}));
