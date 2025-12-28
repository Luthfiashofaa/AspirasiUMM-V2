export type FAQ = {
  id: number;
  question: string;
  answer: string;
  created_at?: string;
  updated_at?: string;
};

export type FAQResponse = {
  success: boolean;
  message: string;
  data: FAQ | FAQ[];
};

export type CreateFAQInput = {
  question: string;
  answer: string;
};

export type UpdateFAQInput = {
  question?: string;
  answer?: string;
};
