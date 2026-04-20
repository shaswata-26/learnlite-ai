"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "@/src/features/auth/api";
import { useAuthStore } from "@/src/store/auth-store";
import type {
  ApiResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from "@/src/features/auth/types";

export function useRegister() {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation<
    ApiResponse<{ user: AuthUser }>,
    Error,
    RegisterPayload
  >({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setUser(data.data.user);
      queryClient.setQueryData(["current-user"], data);
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const { setUser } = useAuthStore();

  return useMutation<
    ApiResponse<{ user: AuthUser }>,
    Error,
    LoginPayload
  >({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setUser(data.data.user);
      queryClient.setQueryData(["current-user"], data);
    },
  });
}

export function useCurrentUser() {
  const { setUser, clearUser } = useAuthStore();

  return useQuery<ApiResponse<{ user: AuthUser }>, Error>({
    queryKey: ["current-user"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const { clearUser } = useAuthStore();

  return useMutation<void, Error, void>({
    mutationFn: logoutUser,
    onSuccess: () => {
      clearUser();
      queryClient.removeQueries({ queryKey: ["current-user"] });
      queryClient.removeQueries({ queryKey: ["profile"] });
      queryClient.removeQueries({ queryKey: ["roadmap"] });
      queryClient.removeQueries({ queryKey: ["progress"] });
      queryClient.removeQueries({ queryKey: ["quiz"] });
    },
  });
}