"use client";

import Link from "next/link";
import { Button } from "@/shared/ui";
import * as styles from "./Header.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          My Blog
        </Link>
        <nav className={styles.nav}>
          <Link href="/posts" className={styles.navLink}>
            블로그
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="sm">
              관리자
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
