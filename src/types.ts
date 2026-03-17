export interface MakePhotosConfig {
  apiKey: string;
  baseUrl?: string;
}

export interface GenerateParams {
  imageUrl: string;
  type: string;
  style: string;
  prompt?: string;
  aspectRatio?: string;
  resolution?: string;
}

export interface GenerateResult {
  resultUrl: string;
  creditsUsed: number;
  creditsRemaining: CreditsBalance;
}

export interface RemoveBgParams {
  imageUrl: string;
}

export interface RemoveBgResult {
  resultUrl: string;
  creditsUsed: number;
  creditsRemaining: CreditsBalance;
}

export interface CreditsBalance {
  monthly: number;
  topup: number;
  total: number;
}

export interface CreditsInfo {
  monthlyRemaining: number;
  topupRemaining: number;
  total: number;
  creditsLimit: number;
  tier: string | null;
  status: string | null;
}

export interface UploadParams {
  file: Uint8Array | ArrayBuffer;
  filename: string;
}

export interface UploadResult {
  imageUrl: string;
}

export interface SignedUploadParams {
  signature: string;
  timestamp: number;
  api_key: string;
  cloud_name: string;
  folder: string;
}

export interface ApiErrorDetail {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}
