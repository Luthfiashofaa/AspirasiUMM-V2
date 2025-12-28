import type { FAQ, FAQResponse, CreateFAQInput, UpdateFAQInput } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const getFAQs = async (): Promise<FAQ[]> => {
  const response = await fetch(`${API_BASE}/api/faqs`);
  if (!response.ok) throw new Error('Failed to fetch FAQs');
  const payload = (await response.json()) as FAQResponse & { data?: unknown };

  // Handle common shapes: array of FAQ, paginator { data: FAQ[] }, or single FAQ object
  const extracted = Array.isArray((payload as { data?: unknown })?.data)
    ? (payload.data as FAQ[])
    : Array.isArray((payload as { data?: { data?: FAQ[] } }).data?.data)
      ? ((payload as { data?: { data?: FAQ[] } }).data?.data as FAQ[])
      : (payload as { data?: FAQ }).data
      ? [(payload as { data?: FAQ }).data as FAQ]
      : [];

  // Filter out falsy/invalid entries to avoid blank FAQ rows
  return extracted.filter((faq) => !!faq && typeof faq.id === 'number' && faq.question && faq.answer);
};

export const getFAQ = async (id: number): Promise<FAQ> => {
  const response = await fetch(`${API_BASE}/api/faqs/${id}`);
  if (!response.ok) throw new Error('Failed to fetch FAQ');
  const data = (await response.json()) as FAQResponse;
  return data.data as FAQ;
};

export const createFAQ = async (token: string, input: CreateFAQInput): Promise<FAQ> => {
  const response = await fetch(`${API_BASE}/api/faqs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create FAQ');
  }
  const data = (await response.json()) as FAQResponse;
  return data.data as FAQ;
};

export const updateFAQ = async (token: string, id: number, input: UpdateFAQInput): Promise<FAQ> => {
  const response = await fetch(`${API_BASE}/api/faqs/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to update FAQ');
  }
  const data = (await response.json()) as FAQResponse;
  return data.data as FAQ;
};

export const deleteFAQ = async (token: string, id: number): Promise<void> => {
  const response = await fetch(`${API_BASE}/api/faqs/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to delete FAQ');
  }
};
