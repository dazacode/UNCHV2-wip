/**
 * Mock auth/session state for the frontend-only demo.
 *
 * This is the single swap-in seam for real auth: replace the constant default
 * and wire `login()/logout()` to your API, and every consumer (the header, the
 * dashboard pages) updates automatically.
 *
 * Reactivity note: read `session.isLoggedIn` / `session.user` DIRECTLY in markup
 * or `$derived`. Do NOT destructure `session` — that snapshots the values and
 * breaks reactivity.
 */

export type UserRole = "User" | "Mod" | "Admin";

export type SessionUser = {
  username: string;
  /** null → CoverArt renders its gradient + initial fallback (no image request). */
  avatar: string | null;
  handle: number;
  role: UserRole;
};

export const MOCK_USER: SessionUser = {
  username: "Daza",
  avatar: null,
  handle: 1337,
  role: "User",
};

class SessionState {
  // Default logged-in so the demo lands on the signed-in experience.
  // A top-level constant renders identically on the server and the client.
  isLoggedIn = $state(true);
  user = $state<SessionUser | null>(MOCK_USER);

  // Arrow methods so `this` stays bound if a method is passed as a bare handler.
  login = () => {
    this.user = MOCK_USER;
    this.isLoggedIn = true;
  };

  logout = () => {
    this.isLoggedIn = false;
    this.user = null;
  };
}

export const session = new SessionState();
