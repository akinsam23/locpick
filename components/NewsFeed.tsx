import { useState, useEffect } from "react";
import { LocationSelector } from "./LocationSelector";
import { FilterBar } from "./FilterBar";
import { NewsCard, NewsItem } from "./NewsCard";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, PlusCircle } from "lucide-react";
import { LOCATIONS_BY_COUNTRY } from "../utils/countries-data";

interface NewsFeedProps {
  news: NewsItem[];
  userCountry: string;
  onSubmitNews: () => void;
}

export function NewsFeed({ news, userCountry, onSubmitNews }: NewsFeedProps) {
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize location when country changes
  useEffect(() => {
    const locations = LOCATIONS_BY_COUNTRY[userCountry] || [];
    if (locations.length > 0) {
      setLocation(locations[0]); // Set to first available location
    } else {
      setLocation(""); // No locations available
    }
  }, [userCountry]);

  const filteredNews = news
    .filter((item) => item.location === location && item.status === "approved")
    .filter((item) =>
      searchQuery
        ? item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    )
    .sort((a, b) => {
      if (sortBy === "recent") {
        return b.updatedAt.getTime() - a.updatedAt.getTime();
      } else if (sortBy === "oldest") {
        return a.updatedAt.getTime() - b.updatedAt.getTime();
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-2xl">Local News</h1>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <LocationSelector value={location} onChange={setLocation} country={userCountry} />
              <FilterBar sortBy={sortBy} onSortChange={setSortBy} />
            </div>
          </div>
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredNews.length} {filteredNews.length === 1 ? "story" : "stories"} in {location}
          </div>
          <Button onClick={onSubmitNews} className="gap-2">
            <PlusCircle className="h-4 w-4" />
            Submit News
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
        {filteredNews.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No news available for this location
          </div>
        )}
      </div>
    </div>
  );
}