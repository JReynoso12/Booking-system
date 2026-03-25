"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Property } from "@/lib/data/types";
import { formatPrice } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`}>
      <Card className="group overflow-hidden border-0 shadow-none hover:shadow-lg transition-shadow">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={property.images[0] || "/placeholder-property.jpg"}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {property.type === "private_room" && (
            <Badge className="absolute top-3 left-3 bg-white/90 text-black">
              Private room
            </Badge>
          )}
        </div>
        <CardContent className="p-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-base line-clamp-1">{property.location.city}, {property.location.country}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{property.title}</p>
              <p className="text-sm text-muted-foreground">
                {property.beds} bed{property.beds > 1 ? "s" : ""} · {property.bathrooms} bath
              </p>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span>{property.rating}</span>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-1">
            <span className="font-semibold">{formatPrice(property.pricePerNight)}</span>
            <span className="text-muted-foreground">/ night</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
