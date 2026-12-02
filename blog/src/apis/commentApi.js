import api from "./axios";

export const createComment = async ({ postId, data }) => {
  console.log(postId, data);

  const res = await api.post(`/posts/${postId}/comments`, data);
  return res.data;
};

export const updateComment = async ({ postId, id, data }) => {
  console.log(postId, id, data);

  const res = await api.put(`posts/${postId}/comments/${id}`, data);
  return res.data;
};

export const deleteComment = async ({ postId, id }) => {
  const res = await api.delete(`posts/${postId}/comments/${id}`);
  return res.data;
};
