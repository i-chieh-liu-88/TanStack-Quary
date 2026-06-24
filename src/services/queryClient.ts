import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30, //// 30 seconds
    },
  },
});

//The staleTime option determines how long data is considered fresh before TanStack Query may check it again
