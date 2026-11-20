export type ApiResponse<T = unknown> = {
  success?: boolean;
  message?: string;
  error?: string;
  data?: T;
};

export async function apiValidateCredentials(payload: {
  email: string;
  password: string;
  mode: "signin" | "signup";
  name?: string;
}): Promise<ApiResponse> {
  try {
    const res = await fetch("/api/auth/validate-credentials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch {
    return { error: "Network error. Please try again." };
  }
}

export async function apiRequestForgotPassword(
  email: string
): Promise<ApiResponse> {
  try {
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await res.json();
  } catch {
    return { error: "Network error. Please try again." };
  }
}

export async function apiResetPassword(payload: {
  email: string;
  code: string;
  newPassword: string;
}): Promise<ApiResponse> {
  try {
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch {
    return { error: "Network error. Please try again." };
  }
}
