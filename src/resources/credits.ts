import type { MakePhotosClient } from "../client";
import type { CreditsInfo } from "../types";

export class CreditsResource {
  constructor(private client: MakePhotosClient) {}

  async get(): Promise<CreditsInfo> {
    const data = await this.client.request<{
      monthly_remaining: number;
      topup_remaining: number;
      total: number;
      credits_limit: number;
      tier: string | null;
      status: string | null;
    }>("GET", "/api/v1/credits");

    return {
      monthlyRemaining: data.monthly_remaining,
      topupRemaining: data.topup_remaining,
      total: data.total,
      creditsLimit: data.credits_limit,
      tier: data.tier,
      status: data.status,
    };
  }
}
