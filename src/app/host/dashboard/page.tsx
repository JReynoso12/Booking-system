"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPropertiesByHostId, getBookingsByHostId, getUserById } from "@/lib/data/mock-db";
import { Building2, CalendarCheck, DollarSign, Star } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HostDashboardPage() {
  const { data: session } = useSession();
  const user = session?.user?.id ? getUserById(session.user.id) : null;
  const properties = session?.user?.id 
    ? getPropertiesByHostId(session.user.id)
    : [];
  const bookings = session?.user?.id
    ? getBookingsByHostId(session.user.id)
    : [];

  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed" && new Date(b.checkOut) >= new Date()
  );
  
  const totalEarnings = bookings
    .filter((b) => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + b.totalPrice, 0);
  
  const pendingEarnings = bookings
    .filter((b) => b.paymentStatus === "pending" && b.status === "confirmed")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
        <p className="text-muted-foreground">Manage your properties and bookings</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Properties</CardTitle>
            <Building2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{properties.length}</div>
            <p className="text-xs text-muted-foreground">
              {properties.filter(p => p.isAvailable).length} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
            <CalendarCheck className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeBookings.length}</div>
            <p className="text-xs text-muted-foreground">
              {bookings.filter(b => b.status === "pending").length} pending
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(totalEarnings)}</div>
            <p className="text-xs text-muted-foreground">
              Lifetime earnings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Earnings</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(pendingEarnings)}</div>
            <p className="text-xs text-muted-foreground">
              From confirmed bookings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button asChild variant="outline">
            <Link href="/host/properties/new">Add New Property</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/host/properties">Manage Properties</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/host/bookings">View Bookings</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Recent Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>Latest reservations for your properties</CardDescription>
        </CardHeader>
        <CardContent>
          {bookings.slice(0, 3).map((booking) => (
            <div key={booking.id} className="flex items-center justify-between py-3 border-b last:border-0">
              <div>
                <p className="font-medium">{booking.property?.title}</p>
                <p className="text-sm text-muted-foreground">
                  {booking.guest?.name} · {formatPrice(booking.totalPrice)}
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                {new Date(booking.checkIn).toLocaleDateString()}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
