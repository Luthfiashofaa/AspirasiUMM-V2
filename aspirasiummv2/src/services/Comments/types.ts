export type CommentItem = {
  id: number;
  pengaduan_id: number;
  user_id: string;
  isi_komentar: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
  user?: {
    nim: string;
    name: string;
    avatar?: string;
  };
};

export type CreateCommentPayload = {
  pengaduan_id: number;
  user_id: string;
  isi_komentar: string;
  is_admin: boolean;
};

export type UpdateCommentPayload = {
  isi_komentar: string;
};

export type CommentResponse = {
  success: boolean;
  message: string;
  data: CommentItem | CommentItem[] | null;
};
