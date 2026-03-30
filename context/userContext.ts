"use client";

import { useEffect, useState } from "react";

type User = {
  nome: string;
  centroDeCusto: string;
  chamado: string;
};

export function useUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith("user="));

    if (match) {
      try {
        setUser(JSON.parse(decodeURIComponent(match.split("=")[1])));
      } catch {}
    }
  }, []);

  return { user };
}
