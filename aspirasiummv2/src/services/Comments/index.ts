import type { CommentItem, CreateCommentPayload, UpdateCommentPayload, CommentResponse } from './types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Get all comments for a specific complaint
 */
export const getComplaintComments = async (complaintId: number): Promise<CommentItem[]> => {
  const response = await fetch(`${API_BASE}/api/complaint/${complaintId}/comments`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }
  
  const payload: CommentResponse = await response.json();
  return Array.isArray(payload.data) ? payload.data : [];
};

/**
 * Create a new comment for a complaint
 */
export const createComment = async (payload: CreateCommentPayload, token: string): Promise<CommentItem> => {
  const response = await fetch(`${API_BASE}/api/complaint/${payload.pengaduan_id}/comment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to create comment');
  }

  const result: CommentResponse = await response.json();
  if (!result.data || Array.isArray(result.data)) {
    throw new Error('Invalid response format');
  }
  return result.data;
};

/**
 * Update an existing comment
 */
export const updateComment = async (
  commentId: number,
  payload: UpdateCommentPayload,
  token: string
): Promise<CommentItem> => {
  const response = await fetch(`${API_BASE}/api/complaint/comment/${commentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to update comment');
  }

  const result: CommentResponse = await response.json();
  if (!result.data || Array.isArray(result.data)) {
    throw new Error('Invalid response format');
  }
  return result.data;
};

/**
 * Delete a comment
 */
export const deleteComment = async (commentId: number, token: string): Promise<void> => {
  const response = await fetch(`${API_BASE}/api/complaint/comment/${commentId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to delete comment');
  }
};
