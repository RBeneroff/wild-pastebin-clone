const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const createPaste = async (content, expiresInHours = null) => {
  const response = await fetch(`${API_URL}/pastes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ content, expiresInHours }),
  });

  if (!response.ok) {
    throw new Error('failed to create paste');
  }

  return response.json();
};

export const getPaste = async (id) => {
  const response = await fetch(`${API_URL}/pastes/${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('paste not found or expired');
    }
    throw new Error('paste failed');
  }

  return response.json();
};