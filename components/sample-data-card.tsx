"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/utils/styles";

type SampleItem = {
  name: string;
  type: string;
  category: string;
  description: string;
  tips: string;
};

const categoryBadge: Record<string, string> = {
  development:
    "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  security:
    "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  payments:
    "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  database:
    "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  devops:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  ui: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200",
};

export default function SampleDataCard({ className }: { className?: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<SampleItem | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleFetch() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/sample-data", {
        method: "POST",
      });

      if (!response.ok) {
        if (response.status === 403) {
          setError("Subscription required to access premium content");
        } else {
          setError("Failed to fetch data");
        }
        setIsLoading(false);
        return;
      }

      const data = await response.json();
      setData(data);
    } catch (err) {
      setError("Network error. Please try again.");
    }

    setIsLoading(false);
  }

  return (
    <Card className={cn("overflow-hidden", className)}>
      <h2 className="font-medium">Sample Premium Data</h2>
      <p className="text-muted-foreground">
        This demonstrates subscription-gated content. Click below to fetch a
        random resource from the API.
      </p>
      <Button className="mt-4" onClick={handleFetch} disabled={isLoading}>
        <Spinner variant="primary" isLoading={isLoading} />
        {isLoading ? "Loading..." : "Fetch Resource"}
      </Button>
      {error && (
        <p className="mt-4 text-sm text-destructive">{error}</p>
      )}
      {data && (
        <div className="mt-8 border rounded-lg overflow-hidden">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-semibold">{data.name}</h3>
              <span
                className={cn(
                  "text-xs px-2 py-1 rounded-full font-medium",
                  categoryBadge[data.category] ??
                    "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                )}
              >
                {data.category}
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              {data.description}
            </p>
            <div className="text-sm">
              <span className="font-medium">Type:</span>{" "}
              <span className="text-muted-foreground">{data.type}</span>
            </div>
            <div className="mt-4 p-3 bg-muted rounded-lg">
              <span className="font-medium text-sm">Tip:</span>
              <p className="text-sm text-muted-foreground mt-1">{data.tips}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
