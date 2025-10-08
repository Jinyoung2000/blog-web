"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/shared/ui";
import { authApi } from "@/shared/api";
import type { User } from "@/shared/api/types";
import * as styles from "./Header.css";

export function Header() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedUser = authApi.getStoredUser();
    setUser(storedUser);

    const handleAuthChange = () => {
      const updatedUser = authApi.getStoredUser();
      setUser(updatedUser);
    };

    window.addEventListener("auth-change", handleAuthChange);
    return () => window.removeEventListener("auth-change", handleAuthChange);
  }, []);

  const handleLogout = () => {
    authApi.logout();
    router.push("/");
    router.refresh();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Logo />
        {!mounted ? (
          <nav className={styles.nav}>
            <Link href="/posts" className={styles.navLink}>
              블로그
            </Link>
          </nav>
        ) : (
          <Navigation user={user} onLogout={handleLogout} />
        )}
      </div>
    </header>
  );
}

function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      Jinyoung's Blog
    </Link>
  );
}

interface NavigationProps {
  user: User | null;
  onLogout: () => void;
}

function Navigation({ user, onLogout }: NavigationProps) {
  return (
    <nav className={styles.nav}>
      <Link href="/posts" className={styles.navLink}>
        블로그
      </Link>
      {user ? (
        <AuthenticatedMenu user={user} onLogout={onLogout} />
      ) : (
        <GuestMenu />
      )}
    </nav>
  );
}

interface AuthenticatedMenuProps {
  user: User;
  onLogout: () => void;
}

function AuthenticatedMenu({ user, onLogout }: AuthenticatedMenuProps) {
  return (
    <div className={styles.authSection}>
      <UserInfo name={user.name} />
      <WriteButton />
      <Button variant="secondary" size="sm" onClick={onLogout}>
        로그아웃
      </Button>
    </div>
  );
}

interface UserInfoProps {
  name: string;
}

function UserInfo({ name }: UserInfoProps) {
  return (
    <div className={styles.userInfo}>
      <span className={styles.userName}>{name}</span>
      <span className={styles.adminBadge}>Admin</span>
    </div>
  );
}

function WriteButton() {
  return (
    <Link href="/posts/write">
      <Button variant="primary" size="sm">
        글쓰기
      </Button>
    </Link>
  );
}

function GuestMenu() {
  return (
    <Link href="/login">
      <Button variant="secondary" size="sm">
        관리자
      </Button>
    </Link>
  );
}
