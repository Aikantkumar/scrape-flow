"use client"

import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient()); //You need only one QueryClient instance for your entire app — that’s why in your code they used

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        {children}
      </ThemeProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

// Why Use React Query?
// Normally, in React:

// tsx
// Copy
// Edit
// useEffect(() => {
//   fetch("/api/data")
//     .then(res => res.json())
//     .then(data => setState(data));
// }, []);
// Problems with this:

// No caching → fetch runs again if you revisit the page.

// No background refetching → data can go stale.

// No retries if the request fails.

// Manual loading/error state management → you have to write extra code.

// React Query solves all of these:

// Caches API results automatically.

// Refreshes data in the background when needed.

// Retries failed requests.

// Makes loading/error states automatic.

// So instead of managing all of that manually, yo