import { useState, useEffect, useCallback } from 'react';
import { getComplaintComments, createComment, updateComment, deleteComment } from '../../services/Comments';
import type { CommentItem, CreateCommentPayload, UpdateCommentPayload } from '../../services/Comments/types';
import { useAuth } from '../Auth/useAuth';

export const useComment = (complaintId: number) => {
  const { token, user } = useAuth();
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!complaintId) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await getComplaintComments(complaintId);
      setComments(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load comments';
      setError(message);
      console.error('[useComment] Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [complaintId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const addComment = async (isiKomentar: string) => {
    if (!token || !user) {
      setError('Anda harus login untuk menambahkan komentar');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload: CreateCommentPayload = {
        pengaduan_id: complaintId,
        user_id: user.nim,
        isi_komentar: isiKomentar,
        is_admin: user.role === 'admin',
      };

      const newComment = await createComment(payload, token);
      setComments((prev) => [newComment, ...prev]);
      return newComment;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add comment';
      setError(message);
      console.error('[useComment] Add error:', err);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const editComment = async (commentId: number, isiKomentar: string) => {
    if (!token) {
      setError('Anda harus login untuk mengedit komentar');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload: UpdateCommentPayload = { isi_komentar: isiKomentar };
      const updated = await updateComment(commentId, payload, token);
      
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? updated : c))
      );
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update comment';
      setError(message);
      console.error('[useComment] Edit error:', err);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeComment = async (commentId: number) => {
    if (!token) {
      setError('Anda harus login untuk menghapus komentar');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await deleteComment(commentId, token);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete comment';
      setError(message);
      console.error('[useComment] Delete error:', err);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    comments,
    isLoading,
    error,
    isSubmitting,
    addComment,
    editComment,
    removeComment,
    refreshComments: fetchComments,
  };
};
