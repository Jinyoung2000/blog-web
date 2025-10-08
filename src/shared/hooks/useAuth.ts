import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/shared/api";

export function useAuth(
  initialAuth?: boolean,
  initialUser?: { name: string; email: string } | null
) {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    initialUser ?? null
  );
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuth ?? false);

  useEffect(() => {
    const checkAuth = () => {
      const storedUser = authApi.getStoredUser();
      setUser(storedUser);
      setIsAuthenticated(!!storedUser);
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  const logout = useCallback(() => {
    authApi.logout();
    setUser(null);
    setIsAuthenticated(false);
    router.push("/");
    router.refresh();
  }, [router]);

  return {
    user,
    isAuthenticated,
    logout,
  };
}
