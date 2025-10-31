import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Clock, MapPin, Video, Radio } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  location: string;
  country: string;
  category: string;
  updatedAt: Date;
  imageUrl?: string;
  videoUrl?: string;
  liveFeedUrl?: string;
  status?: "pending" | "approved" | "rejected";
}

interface NewsCardProps {
  news: NewsItem;
  showStatus?: boolean;
}

export function NewsCard({ news, showStatus = false }: NewsCardProps) {
  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "";
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {news.videoUrl ? (
        <div className="w-full h-48 overflow-hidden bg-black">
          <video
            src={news.videoUrl}
            controls
            className="w-full h-full object-contain"
          />
        </div>
      ) : news.imageUrl ? (
        <div className="w-full h-48 overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={news.imageUrl}
            alt={news.title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : null}
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="line-clamp-2">{news.title}</CardTitle>
          {showStatus && news.status && (
            <Badge className={getStatusColor(news.status)}>
              {news.status}
            </Badge>
          )}
        </div>
        <CardDescription className="line-clamp-2">{news.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{news.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{getTimeAgo(news.updatedAt)}</span>
          </div>
          <Badge variant="outline">{news.category}</Badge>
        </div>
        {(news.videoUrl || news.liveFeedUrl) && (
          <div className="flex flex-wrap gap-2 mt-3">
            {news.videoUrl && (
              <Badge variant="secondary" className="gap-1">
                <Video className="h-3 w-3" />
                Video
              </Badge>
            )}
            {news.liveFeedUrl && (
              <Badge variant="secondary" className="gap-1">
                <Radio className="h-3 w-3" />
                Live Feed
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
