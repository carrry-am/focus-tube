import { Suspense } from "react";
import { SearchInput } from "@/features/search/components/SearchInput";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md space-y-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          FocusTube
        </h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Search and watch without distractions.
        </p>
        <Suspense
          fallback={
            <div className="h-14 w-full bg-muted rounded-md animate-pulse" />
          }
        >
          <SearchInput className="shadow-xl py-6 text-lg" />
        </Suspense>
      </div>
    </main>
  );
}
