import { MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LOCATIONS_BY_COUNTRY } from "../utils/countries-data";

interface LocationSelectorProps {
  value: string;
  onChange: (value: string) => void;
  country: string;
}

export function LocationSelector({ value, onChange, country }: LocationSelectorProps) {
  const locations = LOCATIONS_BY_COUNTRY[country] || [];

  // If no locations available for this country, show a message
  if (locations.length === 0) {
    return (
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5 text-gray-400" />
        <div className="text-sm text-gray-500 italic">
          No locations available for this country
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <MapPin className="h-5 w-5 text-gray-500" />
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-[240px]">
          <SelectValue placeholder="Select location" />
        </SelectTrigger>
        <SelectContent className="max-h-[300px]">
          {locations.map((location) => (
            <SelectItem key={location} value={location}>
              {location}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
