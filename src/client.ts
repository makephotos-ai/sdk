import type { MakePhotosConfig } from "./types";
import { MakePhotosError, AuthenticationError } from "./errors";
import { GenerateResource } from "./resources/generate";
import { RemoveBgResource } from "./resources/remove-bg";
import { CreditsResource } from "./resources/credits";
import { UploadResource } from "./resources/upload";

const DEFAULT_BASE_URL = "https://makephotos.ai";

export class MakePhotosClient {
  private apiKey: string;
  private baseUrl: string;

  public generate: GenerateResource;
  public removeBg: RemoveBgResource;
  public credits: CreditsResource;
  public upload: UploadResource;

  constructor(config: MakePhotosConfig) {
    if (!config.apiKey) {
      throw new AuthenticationError(
        "API key is required. Get one at https://makephotos.ai/platform/developers"
      );
    }

    this.apiKey = config.apiKey;
    this.baseUrl = (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");

    this.generate = new GenerateResource(this);
    this.removeBg = new RemoveBgResource(this);
    this.credits = new CreditsResource(this);
    this.upload = new UploadResource(this);
  }

  async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const separator = path.includes("?") ? "&" : "?";
    const url = `${this.baseUrl}${path}${separator}key=${this.apiKey}`;

    const headers: Record<string, string> = {};
    if (body) {
      headers["Content-Type"] = "application/json";
    }

    const options: RequestInit = { method, headers };
    if (body) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(url, options);

    if (!res.ok) {
      let errorBody: { error: { code: string; message: string; details?: Record<string, unknown> } };
      try {
        errorBody = await res.json();
      } catch {
        throw new MakePhotosError(
          `Request failed with status ${res.status}`,
          "request_failed",
          res.status
        );
      }

      if (errorBody?.error) {
        throw MakePhotosError.fromResponse(errorBody, res.status);
      }

      throw new MakePhotosError(
        `Request failed with status ${res.status}`,
        "request_failed",
        res.status
      );
    }

    return res.json() as Promise<T>;
  }
}
