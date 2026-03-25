"use client";

import Image from "next/image";
import Link from "next/link";
import { mockProperties, mockUsers, getUserById } from "@/lib/data/mock-db";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { formatPrice } from "@/lib/utils";
import { Star, MapPin, Search, ExternalLink } from "lucide-react";

export default function AdminPropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProperties = mockProperties.filter(
    (property) =>
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Properties</h1>
        <p className="text-muted-foreground">Manage all properties</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle>All Properties</CardTitle>
              <CardDescription>{filteredProperties.length} properties found</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search properties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProperties.map((property) => {
              const host = getUserById(property.hostId);
              return (
                <div key={property.id} className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg">
                  <div className="relative w-full md:w-48 h-32 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={property.images[0] || "/placeholder-property.jpg"}
                      alt={property.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{property.title}</h3>
                          <Link 
                            href={`/properties/${property.id}`}
                            className="text-muted-foreground hover:text-primary"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Link>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3" />
                          {property.location.city}, {property.location.country}
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="font-medium">{property.rating}</span>
                            <span className="text-muted-foreground">({property.reviewCount} reviews)</span>
                          </div>
                          <Badge variant={property.isAvailable ? "default" : "secondary"}>
                            {property.isAvailable ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">{formatPrice(property.pricePerNight)}</p>
                        <p className="text-sm text-muted-foreground">/night</p>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between text-sm">
                        <div className="text-muted-foreground">
                          Host: <span className="font-medium text-foreground">{host?.name || "Unknown"}</span>
                        </div>
                        <div className="text-muted-foreground">
                          Created: {new Date(property.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
