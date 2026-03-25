import { notFound } from "next/navigation";
import { getPropertyById, getUserById } from "@/lib/data/mock-db";
import { PropertyGallery } from "@/components/property/property-gallery";
import { BookingWidget } from "@/components/property/booking-widget";
import { AmenityIcon } from "@/components/property/amenity-icon";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Users, Bed, Bath, Calendar } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface PropertyPageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PropertyPageProps) {
  const property = getPropertyById(params.id);
  
  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: `${property.title} - Booking System`,
    description: property.description,
  };
}

export default function PropertyPage({ params }: PropertyPageProps) {
  const property = getPropertyById(params.id);
  
  if (!property) {
    notFound();
  }

  const host = getUserById(property.hostId);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{property.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-semibold">{property.rating}</span>
            <span className="text-muted-foreground">({property.reviewCount} reviews)</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            {property.location.city}, {property.location.country}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="mb-8">
        <PropertyGallery images={property.images} title={property.title} />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Property Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">
                  {property.type === "entire_place" ? "Entire place" : "Private room"} hosted by {host?.name}
                </h2>
                <p className="text-muted-foreground">
                  {property.maxGuests} guests · {property.bedrooms} bedroom{property.bedrooms > 1 ? "s" : ""} · {property.beds} bed{property.beds > 1 ? "s" : ""} · {property.bathrooms} bath{property.bathrooms > 1 ? "s" : ""}
                </p>
              </div>
              <Avatar className="w-14 h-14">
                <AvatarImage src={host?.image} alt={host?.name} />
                <AvatarFallback>{host?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            <Separator />
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold mb-3">About this place</h2>
            <p className="text-muted-foreground leading-relaxed">
              {property.description}
            </p>
          </div>

          <Separator />

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-semibold mb-4">What this place offers</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.amenities.map((amenity) => (
                <AmenityIcon key={amenity} amenity={amenity} />
              ))}
            </div>
          </div>

          <Separator />

          {/* Host Info */}
          {host?.hostProfile && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Meet your host</h2>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={host.image} alt={host.name} />
                  <AvatarFallback>{host.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{host.name}</h3>
                  <p className="text-muted-foreground text-sm mb-2">Host since {new Date(host.createdAt).getFullYear()}</p>
                  <p className="text-sm">{host.hostProfile.bio}</p>
                  <div className="flex gap-4 mt-3 text-sm">
                    <div>
                      <span className="font-semibold">{host.hostProfile.responseRate}%</span>
                      <span className="text-muted-foreground ml-1">response rate</span>
                    </div>
                    <div>
                      <span className="font-semibold">{host.hostProfile.responseTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Booking Widget */}
        <div className="lg:col-span-1">
          <BookingWidget property={property} />
        </div>
      </div>
    </div>
  );
}
