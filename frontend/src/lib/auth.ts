export interface AdminUser {
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface StoredAdmin extends AdminUser {
  password: string;
}

const SESSION_KEY = "ptr_admin_session";
const USERS_KEY = "ptr_admin_users";

export const DEFAULT_ADMIN = {
  name: "Admin",
  email: "admin@pythontrainingranchi.com",
  password: "admin123",
  role: "Administrator",
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function toPublicUser(user: StoredAdmin): AdminUser {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

function readUsers(): StoredAdmin[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const parsed = raw ? (JSON.parse(raw) as StoredAdmin[]) : [];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore malformed storage and reseed
  }
  const seeded: StoredAdmin[] = [
    {
      name: DEFAULT_ADMIN.name,
      email: DEFAULT_ADMIN.email,
      password: DEFAULT_ADMIN.password,
      role: DEFAULT_ADMIN.role,
      createdAt: new Date().toISOString(),
    },
  ];
  writeUsers(seeded);
  return seeded;
}

function writeUsers(users: StoredAdmin[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getAdminSession(): AdminUser | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    if (!parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveAdminSession(user: AdminUser) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearAdminSession() {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function loginAdmin(
  email: string,
  password: string,
): { ok: true; user: AdminUser } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const users = readUsers();
  const found = users.find((user) => user.email.toLowerCase() === normalizedEmail);

  if (!found || found.password !== password) {
    return { ok: false, error: "Invalid email or password. Please try again." };
  }

  const sessionUser = toPublicUser(found);
  saveAdminSession(sessionUser);
  return { ok: true, user: sessionUser };
}

export function registerAdmin(input: {
  name: string;
  email: string;
  password: string;
}): { ok: true; user: AdminUser } | { ok: false; error: string } {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  if (name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "Password must be at least 6 characters long." };
  }

  const users = readUsers();
  if (users.some((user) => user.email.toLowerCase() === email)) {
    return { ok: false, error: "An admin account with this email already exists." };
  }

  const newUser: StoredAdmin = {
    name,
    email,
    password: input.password,
    role: "Administrator",
    createdAt: new Date().toISOString(),
  };
  writeUsers([...users, newUser]);

  const sessionUser = toPublicUser(newUser);
  saveAdminSession(sessionUser);
  return { ok: true, user: sessionUser };
}
