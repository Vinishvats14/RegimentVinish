import { User, IUser } from './user.model';

export interface UpdateProfileData {
  name?: string;
  email?: string;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Get user profile by ID
 * @param userId - User ID
 * @returns User profile data
 * @throws Error if user not found
 */
export async function getUserById(userId: string): Promise<UserResponse> {
  const user = await User.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Update user profile
 * @param userId - User ID
 * @param updateData - Data to update (name, email)
 * @returns Updated user profile data
 * @throws Error if user not found or email already exists
 */
export async function updateUserProfile(
  userId: string,
  updateData: UpdateProfileData
): Promise<UserResponse> {
  const user = await User.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  // Check if email is being updated and if it already exists
  if (updateData.email && updateData.email.toLowerCase() !== user.email) {
    const existingUser = await User.findOne({ 
      email: updateData.email.toLowerCase(),
      _id: { $ne: userId }
    });
    
    if (existingUser) {
      throw new Error('Email already exists');
    }
  }

  // Update user fields
  if (updateData.name !== undefined) {
    user.name = updateData.name;
  }
  
  if (updateData.email !== undefined) {
    user.email = updateData.email.toLowerCase();
  }

  await user.save();

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

/**
 * Soft delete user account (set isDeleted = true)
 * @param userId - User ID
 * @returns Success message
 * @throws Error if user not found
 */
export async function softDeleteUser(userId: string): Promise<void> {
  const user = await User.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  user.isDeleted = true;
  await user.save();
}

/**
 * Get all users (admin only)
 * @returns List of all users
 */
export async function getAllUsers(): Promise<UserResponse[]> {
  const users = await User.find({ isDeleted: false });
  
  return users.map(user => ({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }));
}

/**
 * Update any user by ID (admin only)
 * @param userId - User ID to update
 * @param updateData - Data to update
 * @returns Updated user profile data
 * @throws Error if user not found or email already exists
 */
export async function updateUserById(
  userId: string,
  updateData: UpdateProfileData
): Promise<UserResponse> {
  return updateUserProfile(userId, updateData);
}

/**
 * Soft delete any user by ID (admin only)
 * @param userId - User ID to delete
 * @returns Success message
 * @throws Error if user not found
 */
export async function deleteUserById(userId: string): Promise<void> {
  return softDeleteUser(userId);
}
