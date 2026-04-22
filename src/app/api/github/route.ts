import { NextResponse } from "next/server";

export async function GET() {
  // In a real scenario, this would use a Personal Access Token to fetch live GitHub stats via GraphQL or REST.
  // This simulation demonstrates how the frontend would hook into a Next.js route handler for server-side logic and rate-limit protection.
  
  const mockGitHubStats = {
    stars: 124,
    commits: 1845,
    prs: 32,
    username: "Madhumathi1502",
    updatedAt: new Date().toISOString()
  };

  return NextResponse.json(mockGitHubStats, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate",
    },
  });
}
