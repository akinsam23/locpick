import { Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { COUNTRIES } from "../utils/countries-data";

interface CountrySelectorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function CountrySelector({ value, onChange, className }: CountrySelectorProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Globe className="h-5 w-5 text-gray-500" />
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-[240px]">
          <SelectValue placeholder="Select country" />
        </SelectTrigger>
        <SelectContent className="max-h-[300px]">
          {COUNTRIES.map((country) => (
            <SelectItem key={country.code} value={country.code}>
              {country.name}
              {country.hasStates && " ⭐"}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
