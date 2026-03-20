export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(name: string, value: string, maxAge: number): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax; max-age=${maxAge}`;
}

export function removeCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; path=/; max-age=0`;
}

export function setAuthCookies(accessToken: string, refreshToken: string): void {
  setCookie("accessToken", accessToken, 86400); // 1 day
  setCookie("refreshToken", refreshToken, 604800); // 7 days
}

export function clearAuthCookies(): void {
  removeCookie("accessToken");
  removeCookie("refreshToken");
}

export function getAccessToken(): string | null {
  return getCookie("accessToken");
}

export function getRefreshToken(): string | null {
  return getCookie("refreshToken");
}
