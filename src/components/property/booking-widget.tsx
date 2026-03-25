"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { format, differenceInDays } from "date-fns";
import { Calendar as CalendarIcon, Users, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Property } from "@/lib/data/types";
import { cn, formatPrice } from "@/lib/utils";
import { isDateAvailable } from "@/lib/data/mock-db";

interface BookingWidgetProps {
  property: Property;
}

export function BookingWidget({ property }: BookingWidgetProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const subtotal = nights * property.pricePerNight;
  const total = subtotal + property.cleaningFee + property.serviceFee;

  const disabledDays = (date: Date) => {
    return !isDateAvailable(property.id, date);
  };

  const handleReserve = () => {
    if (!session) {
      router.push(`/login?callbackUrl=/properties/${property.id}`);
      return;
    }

    if (!checkIn || !checkOut) {
      return;
    }

    // Navigate to booking confirmation with query params
    const params = new URLSearchParams({
      propertyId: property.id,
      checkIn: checkIn.toISOString(),
      checkOut: checkOut.toISOString(),
      guests: guests.toString(),
    });
    router.push(`/booking/confirm?${params.toString()}`);
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-baseline gap-2">
          <span className="text-2xl">{formatPrice(property.pricePerNight)}</span>
          <span className="text-base font-normal text-muted-foreground">night</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-2 border rounded-lg overflow-hidden">
          <Popover>
            <PopoverTrigger asChild>
              <button className="p-3 text-left hover:bg-accent border-r">
                <div className="text-xs font-medium uppercase">Check-in</div>
                <div className={cn("text-sm", !checkIn && "text-muted-foreground")}>
                  {checkIn ? format(checkIn, "MMM d") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={disabledDays}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <button className="p-3 text-left hover:bg-accent">
                <div className="text-xs font-medium uppercase">Check-out</div>
                <div className={cn("text-sm", !checkOut && "text-muted-foreground")}>
                  {checkOut ? format(checkOut, "MMM d") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={disabledDays}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guests Selection */}
        <div className="border rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Guests</div>
              <div className="text-sm text-muted-foreground">{guests} guest{guests > 1 ? "s" : ""}</div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                disabled={guests <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-4 text-center">{guests}</span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => setGuests(Math.min(property.maxGuests, guests + 1))}
                disabled={guests >= property.maxGuests}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Reserve Button */}
        <Button
          className="w-full"
          size="lg"
          onClick={handleReserve}
          disabled={!checkIn || !checkOut || isSubmitting}
        >
          {isSubmitting ? "Processing..." : !session ? "Sign in to Reserve" : "Reserve"}
        </Button>

        {nights > 0 && (
          <>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="underline">
                  {formatPrice(property.pricePerNight)} x {nights} nights
                </span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Cleaning fee</span>
                <span>{formatPrice(property.cleaningFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="underline">Service fee</span>
                <span>{formatPrice(property.serviceFee)}</span>
              </div>
            </div>
            <div className="border-t pt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </>
        )}

        <Badge variant="secondary" className="w-full justify-center">
          You won&apos;t be charged yet
        </Badge>
      </CardContent>
    </Card>
  );
}
