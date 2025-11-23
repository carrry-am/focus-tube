"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SearchOrder } from "../types";

interface SearchInputProps {
  className?: string;
}

export const SearchInput = ({ className }: SearchInputProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [order, setOrder] = useState<SearchOrder>(
    (searchParams.get("order") as SearchOrder) || "relevance"
  );

  useEffect(() => {
    const q = searchParams.get("q");
    const o = searchParams.get("order") as SearchOrder;
    if (q !== null && q !== query) {
      setQuery(q);
    }
    if (o !== null && o !== order) {
      setOrder(o);
    }
  }, [searchParams, query, order]);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (query.trim()) {
      router.push(
        `/search?q=${encodeURIComponent(query)}&order=${encodeURIComponent(
          order
        )}`
      );
    }
  };

  // orderが変更されたら検索を実行（クエリがある場合のみ）
  const handleOrderChange = (newOrder: SearchOrder) => {
    setOrder(newOrder);
    if (query.trim()) {
      router.push(
        `/search?q=${encodeURIComponent(query)}&order=${encodeURIComponent(
          newOrder
        )}`
      );
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className={cn("flex w-full items-center space-x-2", className)}
    >
      <Input
        type="text"
        placeholder="Search videos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 bg-background"
      />
      <Select value={order} onValueChange={handleOrderChange}>
        <SelectTrigger className="w-[130px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="relevance">Relevance</SelectItem>
          <SelectItem value="date">Upload date</SelectItem>
          <SelectItem value="viewCount">View count</SelectItem>
          <SelectItem value="rating">Rating</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit" size="icon">
        <Search className="h-4 w-4" />
        <span className="sr-only">Search</span>
      </Button>
    </form>
  );
};
