/**
 * Simple admin auth using localStorage token.
 * Password is checked against ADMIN_PASSWORD (default: onebite@2024).
 * For production, replace with NextAuth or proper JWT.
 */

export const ADMIN_TOKEN_KEY = "onebite-admin-token";
export const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "onebite@2024";

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ADMIN_TOKEN_KEY) === "authenticated";
}

export function loginAdmin(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(ADMIN_TOKEN_KEY, "authenticated");
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}
