"use client";

import { useCallback, useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  avatar: string | null;
  role: string;
  subscription: string;
}

export function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { data: currentUser, refetch } = trpc.user.me.useQuery(undefined, {
    enabled: typeof window !== "undefined" && !!localStorage.getItem("authToken"),
    retry: false,
    onError: () => {
      localStorage.removeItem("authToken");
      localStorage.removeItem("isLoggedIn");
      setUser(null);
    },
  });

  const loginMutation = trpc.user.login.useMutation();
  const registerMutation = trpc.user.register.useMutation();

  useEffect(() => {
    if (currentUser) {
      setUser(currentUser as unknown as User);
    }
    setIsLoading(false);
  }, [currentUser]);

  const login = useCallback(
    async (credentials: { email?: string; phone?: string; password: string }) => {
      const result = await loginMutation.mutateAsync(credentials);
      localStorage.setItem("authToken", result.token);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", result.user.name);
      localStorage.setItem("isAdmin", result.user.role === "ADMIN" || result.user.role === "SUPER_ADMIN" ? "true" : "false");
      setUser(result.user as unknown as User);
      await refetch();
      return result;
    },
    [loginMutation, refetch]
  );

  const register = useCallback(
    async (data: {
      email: string;
      phone?: string;
      password: string;
      name: string;
      username: string;
    }) => {
      const result = await registerMutation.mutateAsync(data);
      localStorage.setItem("authToken", result.token);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", result.user.name);
      setUser(result.user as unknown as User);
      await refetch();
      return result;
    },
    [registerMutation, refetch]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    localStorage.removeItem("isAdmin");
    setUser(null);
    router.push("/login");
  }, [router]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.role === "ADMIN" || user?.role === "SUPER_ADMIN",
    login,
    register,
    logout,
    refetch,
  };
}

