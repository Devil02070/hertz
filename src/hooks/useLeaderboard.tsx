import { useQuery } from "@tanstack/react-query";

export interface LeaderboardData {
  rank: number;
  account: string;
  account_value: number;
  realized_pnl: number;
  roi: number;
  volume: number;
}

export interface LeaderboardResponse {
  items: LeaderboardData[];
  total_count: number;
}

interface UseLeaderboardParams {
  sort_key?: "account_value" | "realized_pnl" | "roi" | "volume";
  sort_dir?: "asc" | "desc";
  limit?: number;
  offset?: number;
}

const API_BASE =
  "https://trading-api-http-dev-netna-us-central1-410192433417.us-central1.run.app";

async function fetchLeaderboard({
  sort_key,
  sort_dir,
  limit = 10,
  offset = 0,
}: UseLeaderboardParams): Promise<LeaderboardResponse> {
  const url = new URL("/api/v1/leaderboard", API_BASE);
  if (sort_key) url.searchParams.set("sort_key", sort_key);
  if (sort_dir) url.searchParams.set("sort_dir", sort_dir);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  const res = await fetch(url.toString());

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export const useLeaderboard = (params: UseLeaderboardParams = {}) => {
  return useQuery<LeaderboardResponse, Error>({
    queryKey: ["leaderboard", params],
    queryFn: () => fetchLeaderboard(params),
    staleTime: 30 * 1000, // cache for 30s
    retry: 1,
  });
};
