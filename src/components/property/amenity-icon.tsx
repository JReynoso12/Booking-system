import {
  Wifi,
  Wind,
  ChefHat,
  Tv,
  Waves,
  Dumbbell,
  Car,
  Umbrella,
  Flame,
  Mountain,
  Thermometer,
  Bath,
  Coffee,
  Utensils,
  HelpCircle,
} from "lucide-react";

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-5 h-5" />,
  "Air Conditioning": <Wind className="w-5 h-5" />,
  Kitchen: <ChefHat className="w-5 h-5" />,
  Washer: <Bath className="w-5 h-5" />,
  TV: <Tv className="w-5 h-5" />,
  Pool: <Waves className="w-5 h-5" />,
  Gym: <Dumbbell className="w-5 h-5" />,
  Parking: <Car className="w-5 h-5" />,
  Elevator: <HelpCircle className="w-5 h-5" />,
  Doorman: <HelpCircle className="w-5 h-5" />,
  "Ocean View": <Waves className="w-5 h-5" />,
  "Mountain View": <Mountain className="w-5 h-5" />,
  Balcony: <Umbrella className="w-5 h-5" />,
  Fireplace: <Flame className="w-5 h-5" />,
  Heating: <Thermometer className="w-5 h-5" />,
  Garden: <Umbrella className="w-5 h-5" />,
  BBQ: <Flame className="w-5 h-5" />,
  "Shared Kitchen": <Utensils className="w-5 h-5" />,
  Workspace: <Coffee className="w-5 h-5" />,
  "Tour Assistance": <HelpCircle className="w-5 h-5" />,
  "Airport Pickup": <Car className="w-5 h-5" />,
  Beachfront: <Waves className="w-5 h-5" />,
  "Private Pool": <Waves className="w-5 h-5" />,
};

interface AmenityIconProps {
  amenity: string;
}

export function AmenityIcon({ amenity }: AmenityIconProps) {
  const icon = amenityIcons[amenity] || <HelpCircle className="w-5 h-5" />;

  return (
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm">{amenity}</span>
    </div>
  );
}
