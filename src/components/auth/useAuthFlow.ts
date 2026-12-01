import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import {
  apiValidateCredentials,
  apiRequestForgotPassword,
  apiResetPassword,
} from "@/lib/api/auth-client";
import { type SocialProvider } from "./AuthSocialButtons";

export type AuthStep = "credentials" | "otp" | "forgot";
export type AuthMode = "signin" | "signup";
export type ForgotStep = "request" | "reset";

export function useAuthFlow() {
  const searchParams = useSearchParams();
  const initialError = searchParams.get("error");
  const initialView = searchParams.get("view");
  const initialEmail = searchParams.get("email") || "";
  const initialCode = searchParams.get("code") || "";

  const [step, setStep] = useState<AuthStep>(
    initialView === "reset" ? "forgot" : "credentials"
  );
  const [mode, setMode] = useState<AuthMode>("signin");

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [otpCode, setOtpCode] = useState("");
  const [countdown, setCountdown] = useState(0);

  const [forgotStep, setForgotStep] = useState<ForgotStep>(
    initialCode ? "reset" : "request"
  );
  const [forgotCode, setForgotCode] = useState(initialCode);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<SocialProvider | null>(null);
  const [error, setError] = useState<string | null>(
    initialError === "CredentialsSignin"
      ? "Invalid credentials. Please verify your details."
      : initialError === "OAuthAccountNotLinked"
      ? "Email already linked to another authentication provider."
      : initialError
      ? "Sign-in failed. Please try again."
      : null
  );
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  function resetFeedback() {
    setError(null);
    setSuccess(null);
  }

  async function handleCredentialsSubmit(e: React.FormEvent) {
    e.preventDefault();
    resetFeedback();

    if (!email.trim() || !password.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    const data = await apiValidateCredentials({ email, password, mode, name });
    setLoading(false);

    if (data.error) {
      setError(data.error);
      return;
    }

    setStep("otp");
    setCountdown(45);
    setSuccess(data.message || "A 6-digit verification code has been dispatched to your email.");
  }

  async function handleVerifyOtp(codeToVerify?: string) {
    resetFeedback();
    const finalCode = (codeToVerify || otpCode).trim();

    if (!finalCode || finalCode.length !== 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setLoading(true);
    const res = await signIn("credentials", {
      redirect: false,
      email,
      otp: finalCode,
      authType: "otp",
    });

    if (res?.error) {
      setError(res.error);
      setLoading(false);
      return;
    }

    window.location.href = "/dashboard";
  }

  async function handleResendOtp() {
    resetFeedback();
    setLoading(true);
    const data = await apiValidateCredentials({ email, password, mode, name });
    setLoading(false);

    if (data.error) {
      setError(data.error);
      return;
    }

    setCountdown(45);
    setSuccess("A new 6-digit code has been dispatched to your inbox.");
  }

  async function handleSocialSignIn(provider: SocialProvider) {
    resetFeedback();
    setSocialLoading(provider);
    await signIn(provider, { callbackUrl: "/dashboard" });
  }

  async function handleForgotRequest(e: React.FormEvent) {
    e.preventDefault();
    resetFeedback();

    if (!email.trim()) {
      setError("Please enter your account email.");
      return;
    }

    setLoading(true);
    const data = await apiRequestForgotPassword(email);
    setLoading(false);

    if (data.error) {
      setError(data.error);
      return;
    }

    setForgotStep("reset");
    setCountdown(60);
    setSuccess(data.message || "Recovery code sent to your inbox.");
  }

  async function handleForgotReset(e: React.FormEvent) {
    e.preventDefault();
    resetFeedback();

    if (!forgotCode.trim() || forgotCode.trim().length !== 6) {
      setError("Please enter the 6-digit recovery code.");
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const data = await apiResetPassword({
      email,
      code: forgotCode.trim(),
      newPassword,
    });
    setLoading(false);

    if (data.error) {
      setError(data.error);
      return;
    }

    setStep("credentials");
    setMode("signin");
    setPassword("");
    setSuccess("Password updated successfully. Sign in with your new credentials.");
  }

  return {
    step,
    setStep,
    mode,
    setMode,
    email,
    setEmail,
    password,
    setPassword,
    name,
    setName,
    otpCode,
    setOtpCode,
    countdown,
    forgotStep,
    setForgotStep,
    forgotCode,
    setForgotCode,
    newPassword,
    setNewPassword,
    confirmPassword,
    setConfirmPassword,
    loading,
    socialLoading,
    error,
    success,
    resetFeedback,
    handleCredentialsSubmit,
    handleVerifyOtp,
    handleResendOtp,
    handleSocialSignIn,
    handleForgotRequest,
    handleForgotReset,
  };
}
