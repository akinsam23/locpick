import { useState } from "react";
import { NewsCard, NewsItem } from "./NewsCard";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Check, X, AlertCircle } from "lucide-react";
import { Badge } from "./ui/badge";

interface AdminPanelProps {
  news: NewsItem[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  adminCountry: string;
}

export function AdminPanel({ news, onApprove, onReject, adminCountry }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState("pending");

  // Filter news by admin's assigned country
  const countryNews = news.filter((item) => item.country === adminCountry);

  const pendingNews = countryNews.filter((item) => item.status === "pending");
  const approvedNews = countryNews.filter((item) => item.status === "approved");
  const rejectedNews = countryNews.filter((item) => item.status === "rejected");

  const renderNewsWithActions = (items: NewsItem[]) => {
    if (items.length === 0) {
      return (
        <div className="text-center py-12 text-gray-500">
          No news items in this category
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item.id} className="relative">
            <NewsCard news={item} showStatus />
            {item.status === "pending" && (
              <div className="mt-3 flex gap-2">
                <Button
                  onClick={() => onApprove(item.id)}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button
                  onClick={() => onReject(item.id)}
                  variant="destructive"
                  className="flex-1"
                >
                  <X className="h-4 w-4 mr-2" />
                  Reject
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl">Admin Panel</h1>
              <p className="text-sm text-gray-600 mt-1">Review and approve news submissions for {adminCountry}</p>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <Badge className="bg-yellow-100 text-yellow-800">
                {pendingNews.length} pending
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="pending">
              Pending ({pendingNews.length})
            </TabsTrigger>
            <TabsTrigger value="approved">
              Approved ({approvedNews.length})
            </TabsTrigger>
            <TabsTrigger value="rejected">
              Rejected ({rejectedNews.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="mt-6">
            {renderNewsWithActions(pendingNews)}
          </TabsContent>

          <TabsContent value="approved" className="mt-6">
            {renderNewsWithActions(approvedNews)}
          </TabsContent>

          <TabsContent value="rejected" className="mt-6">
            {renderNewsWithActions(rejectedNews)}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
