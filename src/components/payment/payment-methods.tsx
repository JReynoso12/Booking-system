"use client";

import { useState } from "react";
import { CreditCard, Smartphone, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { PaymentMethod } from "@/lib/data/types";

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
}

const paymentOptions: { id: PaymentMethod; name: string; description: string; icon: React.ReactNode }[] = [
  {
    id: "gcash",
    name: "GCash",
    description: "Pay with your GCash wallet",
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Pay with your PayPal account",
    icon: <Wallet className="w-5 h-5" />,
  },
  {
    id: "maya",
    name: "Maya",
    description: "Pay with your Maya wallet",
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    id: "credit_card",
    name: "Credit Card",
    description: "Pay with Visa, Mastercard, or Amex",
    icon: <CreditCard className="w-5 h-5" />,
  },
  {
    id: "otc",
    name: "Over the Counter",
    description: "Pay at 7-Eleven, Cebuana, etc.",
    icon: <Wallet className="w-5 h-5" />,
  },
];

export function PaymentMethods({ selectedMethod, onSelect }: PaymentMethodsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Payment Method</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedMethod || ""}
          onValueChange={(value) => onSelect(value as PaymentMethod)}
          className="space-y-3"
        >
          {paymentOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-accent">
              <RadioGroupItem value={option.id} id={option.id} />
              <Label htmlFor={option.id} className="flex items-center gap-3 cursor-pointer flex-1">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  {option.icon}
                </div>
                <div>
                  <p className="font-medium">{option.name}</p>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </div>
              </Label>
            </div>
          ))}
        </RadioGroup>

        {/* Demo Notice */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Demo Mode:</strong> No actual payment will be processed. 
            This is a demonstration of the payment flow only.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
