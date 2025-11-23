import { Suspense } from "react";
import { SearchInput } from "@/features/search/components/SearchInput";
import { SearchResults } from "@/features/search/components/SearchResults";
import { SearchResultsSkeleton } from "@/features/search/components/SearchResultsSkeleton";
import Link from "next/link";

import { SearchOrder } from "@/features/search/types";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; order?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, order } = await searchParams;
  const query = q || "";
  const searchOrder = (order as SearchOrder) || "relevance";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center space-x-4">
          <Link href="/" className="font-bold text-xl mr-4 hidden md:block">
            FocusTube
          </Link>
          <div className="flex-1 max-w-2xl">
            <Suspense
              fallback={
                <div className="h-10 w-full bg-muted rounded-md animate-pulse" />
              }
            >
              <SearchInput />
            </Suspense>
          </div>
        </div>
      </header>
      <main className="flex-1 container py-6">
        <h2 className="text-2xl font-bold tracking-tight mb-6">
          Results for &quot;{query}&quot;
        </h2>
        <Suspense fallback={<SearchResultsSkeleton />}>
          <SearchResults query={query} order={searchOrder} />
        </Suspense>
      </main>
    </div>
  );
}
