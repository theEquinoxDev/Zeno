"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { useAuthFlow } from "./useAuthFlow";
import { AuthAlert } from "./AuthAlert";
import { AuthCredentialsStep } from "./AuthCredentialsStep";
import { AuthOtpStep } from "./AuthOtpStep";
import { AuthPasswordResetStep } from "./AuthPasswordResetStep";

function AuthCardContent() {
  const {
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
  } = useAuthFlow();

  return (
    <div className="relative w-full max-w-[400px] mx-auto bg-background border border-foreground/15 p-6 sm:p-7 shadow-sm">
      {step !== "credentials" && (
        <div className="mb-4">
          <button
            type="button"
            onClick={() => {
              setStep("credentials");
              resetFeedback();
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-foreground/50 hover:text-foreground transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5 text-foreground/60" />
            <span>Back to sign in</span>
          </button>
        </div>
      )}

      <div className="flex flex-col items-center justify-center mb-6 text-center">
        <Logo size={32} />
        {step === "otp" && (
          <p className="mt-2.5 text-xs text-foreground/50 font-sans">
            Enter the 6-digit code sent to your email.
          </p>
        )}
        {step === "forgot" && (
          <p className="mt-2.5 text-xs text-foreground/50 font-sans">
            Receive a recovery code to regain access.
          </p>
        )}
      </div>

      <AuthAlert error={error} success={success} />

      {step === "credentials" && (
        <AuthCredentialsStep
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          name={name}
          setName={setName}
          mode={mode}
          setMode={(m) => {
            setMode(m);
            resetFeedback();
          }}
          onSubmit={handleCredentialsSubmit}
          onForgotPassword={() => {
            setStep("forgot");
            resetFeedback();
          }}
          onSocialSignIn={handleSocialSignIn}
          loading={loading}
          socialLoading={socialLoading}
        />
      )}

      {step === "otp" && (
        <AuthOtpStep
          email={email}
          otpCode={otpCode}
          setOtpCode={setOtpCode}
          countdown={countdown}
          loading={loading}
          onVerify={(code) => handleVerifyOtp(code)}
          onResend={handleResendOtp}
          onBack={() => {
            setStep("credentials");
            resetFeedback();
          }}
        />
      )}

      {step === "forgot" && (
        <AuthPasswordResetStep
          email={email}
          setEmail={setEmail}
          forgotStep={forgotStep}
          setForgotStep={setForgotStep}
          forgotCode={forgotCode}
          setForgotCode={setForgotCode}
          newPassword={newPassword}
          setNewPassword={setNewPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          loading={loading}
          onRequest={handleForgotRequest}
          onReset={handleForgotReset}
          onBackToSignIn={() => {
            setStep("credentials");
            setMode("signin");
            resetFeedback();
          }}
        />
      )}

      <p className="mt-5 pt-3 border-t border-foreground/10 text-[9.5px] text-foreground/40 text-center font-mono leading-relaxed">
        By continuing, you agree to Zeno&apos;s{" "}
        <Link
          href="/terms"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          Terms
        </Link>{" "}
        &amp;{" "}
        <Link
          href="/privacy"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          Privacy
        </Link>
        .
      </p>
    </div>
  );
}

export function AuthCard() {
  return (
    <Suspense
      fallback={
        <div className="bg-background border border-foreground/15 p-8 w-full max-w-[400px] mx-auto shadow-sm flex items-center justify-center min-h-[340px]">
          <Loader2 className="w-5 h-5 animate-spin text-foreground/60" />
        </div>
      }
    >
      <AuthCardContent />
    </Suspense>
  );
}
