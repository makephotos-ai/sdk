import type { MakePhotosClient } from "../client";
import type { GenerateParams, GenerateResult } from "../types";

export class GenerateResource {
  constructor(private client: MakePhotosClient) {}

  async create(params: GenerateParams): Promise<GenerateResult> {
    const body = {
      image_url: params.imageUrl,
      type: params.type,
      style: params.style,
      ...(params.prompt && { prompt: params.prompt }),
      ...(params.aspectRatio && { aspect_ratio: params.aspectRatio }),
      ...(params.resolution && { resolution: params.resolution }),
    };

    const data = await this.client.request<{
      result_url: string;
      credits_used: number;
      credits_remaining: { monthly: number; topup: number; total: number };
    }>("POST", "/api/v1/generate", body);

    return {
      resultUrl: data.result_url,
      creditsUsed: data.credits_used,
      creditsRemaining: data.credits_remaining,
    };
  }
}
