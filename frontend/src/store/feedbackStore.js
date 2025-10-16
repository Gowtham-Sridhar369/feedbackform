import { create } from 'zustand';

const useFeedbackStore = create(set => ({
  step: 1,
  formData: {
    name: '',
    email: '',
    phone: '',
    purchase_date: '',
    products: [],
    feedback: '',
    rating_quality: 0,
    rating_staff: 0,
    rating_overall: 0,
    signature: '',
  },
  setStep: (step) => set({ step }),
  setFormData: (data) => set(state => ({ formData: { ...state.formData, ...data } })),
  resetForm: () => set({
    step: 1,
    formData: {
      name: '',
      email: '',
      phone: '',
      purchase_date: '',
      products: [],
      feedback: '',
      rating_quality: 0,
      rating_staff: 0,
      rating_overall: 0,
      signature: '',
    },
  }),
}));

export default useFeedbackStore;
