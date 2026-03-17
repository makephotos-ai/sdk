import type { MakePhotosClient } from "../client";
import type { RemoveBgParams, RemoveBgResult } from "../types";

export class RemoveBgResource {
  constructor(private client: MakePhotosClient) {}

  async create(params: RemoveBgParams): Promise<RemoveBgResult> {
    const data = await this.client.request<{
      result_url: string;
      credits_used: number;
      credits_remaining: { monthly: number; topup: number; total: number };
    }>("POST", "/api/v1/remove-bg", { image_url: params.imageUrl });

    return {
      resultUrl: data.result_url,
      creditsUsed: data.credits_used,
      creditsRemaining: data.credits_remaining,
    };
  }
}
