import { create } from "zustand";

export const useStore = create((set) => ({
  user: null, // { name, username, email, mobile, consent }
  categories: [], // e.g. ["Action", "Music", "Romance"]
  notes: localStorage.getItem("super_app_notes") || "",

  setUser: (userData) => set({ user: userData }),
  setCategories: (categoryArray) => set({ categories: categoryArray }),
  setNotes: (noteText) => {
    localStorage.setItem("super_app_notes", noteText);
    set({ notes: noteText });
  },
  resetStore: () =>
    set({
      user: null,
      categories: [],
      notes: "",
    }),
}));
