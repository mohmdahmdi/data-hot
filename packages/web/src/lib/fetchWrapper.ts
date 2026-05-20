import { API_URL } from './AxiosConfig';

export async function authFetch(url: string, options: RequestInit = {}) {
  const token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJiMjM2YmNkNi1jNTY0LTRkNGYtODc3ZC1lNDAxNWMwOTkyNWMiLCJlbWFpbCI6Im1vaGFtbWFkLnByMjg1QGdtYWlsLmNvbSIsInVzZXJuYW1lIjoibW9oYW1hZCIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc3OTI3OTYzOSwiZXhwIjoxNzc5MjgzMjM5fQ.6cNH2KhTccxqLLob5KzRSXB067B_Z40XzrFbNVJVKPo';

  const headers = {
    'Content-Type': 'application/json',
    ...{ Authorization: `Bearer ${token}` },
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // Handle token expiration globally
  if (response.status === 401) {
  }

  return response;
}
