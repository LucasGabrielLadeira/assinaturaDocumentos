"use client";

import { useEffect, useState, useCallback } from "react";

type User = {
  matricula: string;
  nome: string;
  role: "ADMIN" | "USER";
  inGroup: "0" | "1";
};

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch from our internal Route Handler
      const response = await fetch("/api/me");
      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setUser(data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return {
    user,
    isAdmin: user?.role === "ADMIN",
    inGroup: user?.inGroup,
    loading,
    refreshUser: fetchUser,
  };
}
