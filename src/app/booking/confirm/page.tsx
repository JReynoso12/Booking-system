"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { format, differenceInDays } from "date-fns";
import { ArrowLeft, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PaymentMethods } from "@/components/payment/payment-methods";
import { getPropertyById, createBooking } from "@/lib/data/mock-db";
import { formatPrice } from "@/lib/utils";
import { PaymentMethod } from "@/lib/data/types";
import Link from "next/link";

export default function BookingConfirmPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { data: session } = useSession();

  const propertyId = searchParams.get("propertyId");
  const checkInStr = searchParams.get("checkIn");
  const checkOutStr = searchParams.get("checkOut");
  const guestsStr = searchParams.get("guests");

  const property = propertyId ? getPropertyById(propertyId) : null;
  const checkIn = checkInStr ? new Date(checkInStr) : null;
  const checkOut = checkOutStr ? new Date(checkOutStr) : null;
  const guests = guestsStr ? parseInt(guestsStr) : 1;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [guestMessage, setGuestMessage] = useState("");

  if (!property || !checkIn || !checkOut) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Invalid Booking</h1>
        <p className="text-muted-foreground mb-6">Please select dates and try again.</p>
        <Button asChild>
          <Link href="/properties">Browse Properties</Link>
        </Button>
      </div>
    );
  }

  const nights = differenceInDays(checkOut, checkIn);
  const subtotal = property.pricePerNight * nights;
  const serviceFee = property.serviceFee;
  const cleaningFee = property.cleaningFee;
  const total = subtotal + serviceFee + cleaningFee;

  const handleConfirm = async () => {
    if (!session?.user?.id) {
      router.push("/login?callbackUrl=/booking/confirm?" + searchParams.toString());
      return;
    }

    setIsProcessing(true);

    const booking = createBooking({
      propertyId: property.id,
      guestId: session.user.id,
      hostId: property.hostId,
      checkIn,
      checkOut,
      guests: { adults: guests, children: 0, infants: 0 },
      nights,
      pricePerNight: property.pricePerNight,
      cleaningFee,
      serviceFee,
      totalPrice: total,
      status: "confirmed",
      paymentStatus: "paid",
      paymentMethod: paymentMethod || "credit_card",
      guestMessage: guestMessage || undefined,
    });

    // Redirect to success page
    router.push(`/booking/success?bookingId=${booking.id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Back Link */}
      <Link
        href={`/properties/${property.id}`}
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to property
      </Link>

      <h1 className="text-2xl font-bold mb-8">Confirm and Pay</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Form */}
        <div className="space-y-6">
          {/* Trip Details */}
          <Card>
            <CardHeader>
              <CardTitle>Your Trip</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Dates</p>
                  <p className="text-sm text-muted-foreground">
                    {format(checkIn, "MMM d")} - {format(checkOut, "MMM d, yyyy")}
                  </p>
                </div>
                <Button variant="link" size="sm" className="h-auto p-0">
                  Edit
                </Button>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Guests</p>
                  <p className="text-sm text-muted-foreground">
                    {guests} guest{guests > 1 ? "s" : ""}
                  </p>
                </div>
                <Button variant="link" size="sm" className="h-auto p-0">
                  Edit
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Message to Host */}
          <Card>
            <CardHeader>
              <CardTitle>Message to Host</CardTitle>
              <CardDescription>
                Let {property.hostId && "your host"} know about your trip
              </CardDescription>
            </CardHeader>
            <CardContent>
              <textarea
                value={guestMessage}
                onChange={(e) => setGuestMessage(e.target.value)}
                placeholder="Hi! I'm visiting for..."
                className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </CardContent>
          </Card>

          {/* Payment Method */}
          <PaymentMethods
            selectedMethod={paymentMethod}
            onSelect={setPaymentMethod}
          />

          {/* Cancellation Policy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Cancellation Policy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Free cancellation for 48 hours after booking. Cancel before check-in 
                and get a full refund minus the service fee.
              </p>
            </CardContent>
          </Card>

          {/* Confirm Button */}
          <Button
            className="w-full"
            size="lg"
            onClick={handleConfirm}
            disabled={!paymentMethod || isProcessing}
          >
            {isProcessing ? "Processing..." : `Confirm and Pay ${formatPrice(total)}`}
          </Button>
        </div>

        {/* Right Column - Summary */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              {/* Property Preview */}
              <div className="flex gap-4 mb-6">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={property.images[0] || "/placeholder-property.jpg"}
                    alt={property.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{property.type === "entire_place" ? "Entire place" : "Private room"}</p>
                  <h3 className="font-medium line-clamp-2">{property.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    ★ {property.rating} · {property.reviewCount} reviews
                  </p>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Price Breakdown */}
              <h3 className="font-semibold text-lg mb-4">Price Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="underline">
                    {formatPrice(property.pricePerNight)} x {nights} nights
                  </span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Cleaning fee</span>
                  <span>{formatPrice(cleaningFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="underline">Service fee</span>
                  <span>{formatPrice(serviceFee)}</span>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
