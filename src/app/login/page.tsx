"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@/shared/ui";
import { authApi } from "@/shared/api";
import * as styles from "./page.css";

const REDIRECT_DELAY_MS = 500;
const DEFAULT_REDIRECT_PATH = "/";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setIsLoading(true);

    try {
      await loginAndRedirect();
    } catch (err) {
      handleLoginError(err);
    }
  };

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const loginAndRedirect = async () => {
    const data = await authApi.login({ email, password });
    authApi.storeAuth(data);

    setSuccess("로그인 성공! 페이지를 이동합니다...");

    const redirectTo = searchParams?.get("from") || DEFAULT_REDIRECT_PATH;
    setTimeout(() => {
      router.push(redirectTo);
      router.refresh();
    }, REDIRECT_DELAY_MS);
  };

  const handleLoginError = (err: unknown) => {
    console.error("Login failed:", err);
    setError("로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.");
    setIsLoading(false);
  };

  return (
    <div className={styles.container}>
      <LoginCard
        email={email}
        password={password}
        isLoading={isLoading}
        success={success}
        error={error}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

interface LoginCardProps {
  email: string;
  password: string;
  isLoading: boolean;
  success: string;
  error: string;
  onEmailChange: (email: string) => void;
  onPasswordChange: (password: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

function LoginCard({
  email,
  password,
  isLoading,
  success,
  error,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: LoginCardProps) {
  return (
    <div className={styles.card}>
      <h1 className={styles.title}>관리자 로그인</h1>
      <form onSubmit={onSubmit} className={styles.form}>
        <EmailInput value={email} onChange={onEmailChange} />
        <PasswordInput value={password} onChange={onPasswordChange} />
        <SubmitButton isLoading={isLoading} />
        <FormMessages success={success} error={error} />
      </form>
    </div>
  );
}

interface EmailInputProps {
  value: string;
  onChange: (email: string) => void;
}

function EmailInput({ value, onChange }: EmailInputProps) {
  return (
    <Input
      type="email"
      label="이메일"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="admin@example.com"
      required
    />
  );
}

interface PasswordInputProps {
  value: string;
  onChange: (password: string) => void;
}

function PasswordInput({ value, onChange }: PasswordInputProps) {
  return (
    <Input
      type="password"
      label="비밀번호"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="••••••••"
      required
    />
  );
}

interface SubmitButtonProps {
  isLoading: boolean;
}

function SubmitButton({ isLoading }: SubmitButtonProps) {
  return (
    <Button type="submit" variant="primary" size="lg" disabled={isLoading}>
      {isLoading ? "로그인 중..." : "로그인"}
    </Button>
  );
}

interface FormMessagesProps {
  success: string;
  error: string;
}

function FormMessages({ success, error }: FormMessagesProps) {
  return (
    <>
      {success && <p className={styles.success}>{success}</p>}
      {error && <p className={styles.error}>{error}</p>}
    </>
  );
}
