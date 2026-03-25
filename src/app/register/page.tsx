import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Sign Up - Booking System",
  description: "Create a new account",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md">
        <RegisterForm />
      </div>
    </div>
  );
}
