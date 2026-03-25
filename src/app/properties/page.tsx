import { PropertyGrid } from "@/components/property/property-grid";
import { getAllProperties } from "@/lib/data/mock-db";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";

export const metadata = {
  title: "Properties - Booking System",
  description: "Browse all available properties",
};

export default function PropertiesPage() {
  const properties = getAllProperties();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Properties</h1>
          <p className="text-muted-foreground mt-1">
            {properties.length} places available
          </p>
        </div>
        <Button variant="outline" size="sm">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Property Grid */}
      <PropertyGrid properties={properties} />
    </div>
  );
}
