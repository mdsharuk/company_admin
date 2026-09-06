import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { store } from "@/store";
import { clearAuth, setAccessToken } from "@/store/auth.slice";
import { clearNav } from "@/store/nav.slice";

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

const processQueue = (error: Error | null, token: string | null) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token!)));
  failedQueue = [];
};

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const state = store.getState();
  const token = state.auth?.accessToken;
  if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const isCredentialRequest =
      original?.url?.endsWith("/auth/login") ||
      original?.url?.endsWith("/auth/refresh");

    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !isCredentialRequest
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          original.headers.Authorization = `Bearer ${token}`;
          return apiClient(original);
        });
      }

      original._retry = true;
      isRefreshing = true;
      try {
        const { data } = await axios.post(
          "/auth/refresh",
          {},
          {
            withCredentials: true,
            baseURL: API_BASE_URL,
          },
        );
        store.dispatch(setAccessToken(data.accessToken));
        processQueue(null, data.accessToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return apiClient(original);
      } catch (refreshError) {
        processQueue(refreshError as Error, null);
        store.dispatch(clearAuth());
        store.dispatch(clearNav());
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  },
);
