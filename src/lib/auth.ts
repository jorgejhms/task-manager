import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { users } from '@/db/schema';
import type { Database } from '@/db';
import type { User, NewUser } from '@/db/schema';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createUser(db: Database, data: {
  username: string;
  password: string;
  name: string;
  email: string;
}): Promise<User> {
  const hashedPassword = await hashPassword(data.password);
  
  const newUser: NewUser = {
    username: data.username,
    password: hashedPassword,
    name: data.name,
    email: data.email,
  };
  
  const [user] = await db.insert(users).values(newUser).returning();
  return user;
}

export async function authenticateUser(db: Database, username: string, password: string): Promise<User | null> {
  const [user] = await db.select().from(users).where(eq(users.username, username));
  
  if (!user) {
    return null;
  }
  
  const isValid = await verifyPassword(password, user.password);
  if (!isValid) {
    return null;
  }
  
  return user;
}

export async function getUserById(db: Database, id: number): Promise<User | null> {
  const [user] = await db.select().from(users).where(eq(users.id, id));
  return user || null;
}

export function sanitizeUser(user: User): Omit<User, 'password'> {
  const { password, ...sanitized } = user;
  return sanitized;
}
