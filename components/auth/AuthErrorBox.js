"use client";

export function AuthErrorBox({ error }) {
  if (!error) return null;

  const message =
    typeof error === "string"
      ? error
      : typeof error.message === "string"
      ? error.message
      : "Something went wrong. Please try again.";

  return (
    <div
      role="alert"
      className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700"
    >
      {message}
    </div>
  );
}

export default AuthErrorBox;
