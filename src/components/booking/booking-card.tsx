"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, MapPin, Users, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Booking } from "@/lib/data/types";
import { formatPrice } from "@/lib/utils";
import { updateBookingStatus } from "@/lib/data/mock-db";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface BookingCardProps {
  booking: Booking & { property?: any; host?: any };
  showActions?: boolean;
}

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
};

const paymentStatusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  refunded: "bg-gray-100 text-gray-800",
  failed: "bg-red-100 text-red-800",
};

export function BookingCard({ booking, showActions = false }: BookingCardProps) {
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancel = () => {
    setIsCancelling(true);
    updateBookingStatus(booking.id, "cancelled");
    router.refresh();
    setIsCancelling(false);
  };

  const nights = Math.ceil(
    (new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Property Image */}
          <div className="relative w-full md:w-48 h-32 rounded-lg overflow-hidden shrink-0">
            <Image
              src={booking.property?.images[0] || "/placeholder-property.jpg"}
              alt={booking.property?.title || "Property"}
              fill
              className="object-cover"
            />
          </div>

          {/* Booking Details */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
              <div>
                <Link 
                  href={`/properties/${booking.propertyId}`}
                  className="font-semibold text-lg hover:underline line-clamp-1"
                >
                  {booking.property?.title}
                </Link>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-3 h-3" />
                  {booking.property?.location.city}, {booking.property?.location.country}
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary" className={statusColors[booking.status]}>
                  {booking.status}
                </Badge>
                <Badge variant="secondary" className={paymentStatusColors[booking.paymentStatus]}>
                  {booking.paymentStatus}
                </Badge>
              </div>
            </div>

            {/* Dates & Guests */}
            <div className="flex flex-wrap gap-4 text-sm mb-3">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                {format(new Date(booking.checkIn), "MMM d")} - {format(new Date(booking.checkOut), "MMM d, yyyy")}
                <span className="text-muted-foreground">({nights} nights)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-4 h-4" />
                {booking.guests.adults + booking.guests.children + booking.guests.infants} guests
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div className="font-semibold text-lg">
                {formatPrice(booking.totalPrice)}
              </div>
              
              {showActions && booking.status !== "cancelled" && (
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                  onClick={handleCancel}
                  disabled={isCancelling}
                >
                  {isCancelling ? "Cancelling..." : "Cancel Booking"}
                </Button>
              )}
            </div>

            {booking.guestMessage && (
              <div className="mt-3 p-2 bg-muted rounded text-sm">
                <span className="font-medium">Message to host:</span> {booking.guestMessage}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
