"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Calendar, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getBookingById } from "@/lib/data/mock-db";
import { formatPrice, formatDate } from "@/lib/utils";
import { format } from "date-fns";

export default function BookingSuccessPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("bookingId");
  const booking = bookingId ? getBookingById(bookingId) : null;

  if (!booking) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Booking Not Found</h1>
        <p className="text-muted-foreground mb-6">We couldn&apos;t find your booking details.</p>
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Booking Confirmed!</CardTitle>
          <CardDescription>
            Your reservation has been successfully made.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted rounded-lg p-4">
            <p className="text-sm text-muted-foreground mb-1">Booking Reference</p>
            <p className="text-xl font-bold font-mono">{booking.id.toUpperCase()}</p>
          </div>

          <div className="text-left space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">{booking.property?.title}</p>
                <p className="text-sm text-muted-foreground">
                  {booking.property?.location.city}, {booking.property?.location.country}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">
                  {format(new Date(booking.checkIn), "MMM d")} - {format(new Date(booking.checkOut), "MMM d, yyyy")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {booking.nights} nights
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="font-medium">
                  {booking.guests.adults + booking.guests.children + booking.guests.infants} guests
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="text-left">
            <div className="flex justify-between font-bold text-lg">
              <span>Total Paid</span>
              <span>{formatPrice(booking.totalPrice)}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Paid with {booking.paymentMethod?.replace("_", " ")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1">
              <Link href="/guest/bookings">View My Bookings</Link>
            </Button>
            <Button variant="outline" asChild className="flex-1">
              <Link href="/">Continue Exploring</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your registered email address.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
