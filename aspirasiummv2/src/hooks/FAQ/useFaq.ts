import { useState, useCallback } from 'react';
import type { FAQ, CreateFAQInput, UpdateFAQInput } from '../../services/FAQ/types';
import { getFAQs, getFAQ, createFAQ, updateFAQ, deleteFAQ } from '../../services/FAQ';

type UseFaqState = {
  faqs: FAQ[];
  loading: boolean;
  error: string | null;
};

export const useFaq = (token: string | null) => {
  const [state, setState] = useState<UseFaqState>({
    faqs: [],
    loading: true,
    error: null,
  });

  const fetchFAQs = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const faqs = await getFAQs();
      setState(prev => ({ ...prev, faqs, loading: false }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch FAQs';
      setState(prev => ({ ...prev, error: message, loading: false }));
    }
  }, []);

  const fetchFAQ = useCallback(async (id: number) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const faq = await getFAQ(id);
      setState(prev => ({ ...prev, loading: false }));
      return faq;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch FAQ';
      setState(prev => ({ ...prev, error: message, loading: false }));
      throw error;
    }
  }, []);

  const addFAQ = useCallback(async (input: CreateFAQInput) => {
    if (!token) throw new Error('Not authenticated');
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const faq = await createFAQ(token, input);
      setState(prev => ({ ...prev, faqs: [...prev.faqs, faq], loading: false }));
      return faq;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create FAQ';
      setState(prev => ({ ...prev, error: message, loading: false }));
      throw error;
    }
  }, [token]);

  const editFAQ = useCallback(async (id: number, input: UpdateFAQInput) => {
    if (!token) throw new Error('Not authenticated');
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const updatedFaq = await updateFAQ(token, id, input);
      setState(prev => ({
        ...prev,
        faqs: prev.faqs.map(faq => (faq.id === id ? updatedFaq : faq)),
        loading: false,
      }));
      return updatedFaq;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update FAQ';
      setState(prev => ({ ...prev, error: message, loading: false }));
      throw error;
    }
  }, [token]);

  const removeFAQ = useCallback(async (id: number) => {
    if (!token) throw new Error('Not authenticated');
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      await deleteFAQ(token, id);
      setState(prev => ({
        ...prev,
        faqs: prev.faqs.filter(faq => faq.id !== id),
        loading: false,
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete FAQ';
      setState(prev => ({ ...prev, error: message, loading: false }));
      throw error;
    }
  }, [token]);

  return {
    faqs: state.faqs,
    loading: state.loading,
    error: state.error,
    fetchFAQs,
    fetchFAQ,
    addFAQ,
    editFAQ,
    removeFAQ,
  };
};
