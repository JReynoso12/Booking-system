import { LoginForm } from "@/components/auth/login-form";
import { DemoLogins } from "@/components/auth/demo-logins";

export const metadata = {
  title: "Sign In - Booking System",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md space-y-6">
        <LoginForm />
        <DemoLogins />
      </div>
    </div>
  );
}
