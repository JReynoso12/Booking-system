"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const demoAccounts = [
  { email: "admin@bookingsystem.com", password: "admin", role: "Admin" },
  { email: "maria@example.com", password: "password", role: "Host" },
  { email: "john@example.com", password: "password", role: "Host" },
  { email: "anna@example.com", password: "password", role: "Guest" },
  { email: "carlos@example.com", password: "password", role: "Guest" },
];

export function DemoLogins() {
  const router = useRouter();

  const handleDemoLogin = async (email: string, password: string) => {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!result?.error) {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Demo Accounts</CardTitle>
        <CardDescription className="text-xs">
          Click to log in with a demo account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-2">
          {demoAccounts.map((account) => (
            <Button
              key={account.email}
              variant="outline"
              size="sm"
              onClick={() => handleDemoLogin(account.email, account.password)}
              className="justify-start text-xs"
            >
              <span className="font-medium">{account.role}:</span>
              <span className="ml-2 text-muted-foreground">{account.email}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
