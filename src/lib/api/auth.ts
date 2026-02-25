import apiClient from "@/lib/api-client";

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface UserProfile {
  id: string;
  email: string;
  created_at: string;
}

export async function register(email: string, password: string): Promise<TokenResponse> {
  const { data } = await apiClient.post("/auth/register", { email, password });
  return data;
}

export async function login(email: string, password: string): Promise<TokenResponse> {
  const { data } = await apiClient.post("/auth/login", { email, password });
  return data;
}

export async function getMe(): Promise<UserProfile> {
  const { data } = await apiClient.get("/auth/me");
  return data;
}

export async function googleAuth(credential: string): Promise<TokenResponse> {
  const { data } = await apiClient.post("/auth/google", { credential });
  return data;
}
