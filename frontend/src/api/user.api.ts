const API_BASE_URL = 'http://localhost:3000';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileData {
  name?: string;
  email?: string;
  role?: string;
}

export interface UserProfileResponse {
  success: boolean;
  message: string;
  data: UserProfile;
}

export interface AllUsersResponse {
  success: boolean;
  message: string;
  data: UserProfile[];
}

export interface SuccessResponse {
  success: boolean;
  message: string;
}

/**
 * Get authenticated request headers
 */
function getAuthHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

/**
 * Get current user profile
 */
export async function getProfile(token: string): Promise<UserProfileResponse> {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch profile');
  }

  return result;
}

/**
 * Update user profile
 */
export async function updateProfile(
  token: string,
  data: UpdateProfileData
): Promise<UserProfileResponse> {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update profile');
  }

  return result;
}

/**
 * Soft delete user account
 */
export async function softDeleteAccount(
  token: string
): Promise<SuccessResponse> {
  const response = await fetch(`${API_BASE_URL}/users/profile`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to delete account');
  }

  return result;
}

/**
 * Get all users (admin only)
 */
export async function getAllUsers(token: string): Promise<AllUsersResponse> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'GET',
    headers: getAuthHeaders(token),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch users');
  }

  return result;
}

/**
 * Update user by ID (admin only)
 */
export async function updateUserById(
  token: string,
  userId: string,
  data: UpdateProfileData
): Promise<UserProfileResponse> {
  const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'PUT',
    headers: getAuthHeaders(token),
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update user');
  }

  return result;
}

/**
 * Delete user by ID (admin only)
 */
export async function deleteUserById(
  token: string,
  userId: string
): Promise<SuccessResponse> {
  const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(token),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to delete user');
  }

  return result;
}
