import { create } from 'zustand'

export interface Experience {
  id: string
  company: string
  position: string
  description: string
}

interface CVStore {
  experiences: Experience[]
  addExperience: (exp: Experience) => void
  removeExperience: (id: string) => void
  updateExperience: (id: string, exp: Partial<Experience>) => void
  reorderExperiences: (startIndex: number, endIndex: number) => void
}

export const useCVStore = create<CVStore>((set) => ({
  experiences: [],
  
  reorderExperiences: (startIndex, endIndex) => set((state) => {
    const result = Array.from(state.experiences);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return { experiences: result };
  }),
  addExperience: (exp) => set((state) => ({ experiences: [...state.experiences, exp] })),
  removeExperience: (id) => set((state) => ({ 
    experiences: state.experiences.filter((e) => e.id !== id) 
  })),
  updateExperience: (id, updatedExp) => set((state) => ({
    experiences: state.experiences.map((e) => e.id === id ? { ...e, ...updatedExp } : e)
  }))
}))
