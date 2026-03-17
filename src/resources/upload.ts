import type { MakePhotosClient } from "../client";
import type { UploadParams, UploadResult, SignedUploadParams } from "../types";

export class UploadResource {
  constructor(private client: MakePhotosClient) {}

  async create(params: UploadParams): Promise<UploadResult> {
    const signed = await this.client.request<SignedUploadParams>(
      "GET",
      "/api/v1/upload/signed"
    );

    const formData = new FormData();
    const fileBytes = params.file instanceof ArrayBuffer
      ? new Uint8Array(params.file)
      : params.file;
    const blob = new Blob([fileBytes as BlobPart], { type: "image/jpeg" });
    formData.append("file", blob, params.filename);
    formData.append("api_key", signed.api_key);
    formData.append("timestamp", String(signed.timestamp));
    formData.append("signature", signed.signature);
    formData.append("folder", signed.folder);

    const uploadUrl = `https://api.cloudinary.com/v1_1/${signed.cloud_name}/image/upload`;

    const res = await fetch(uploadUrl, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Cloudinary upload failed (${res.status}): ${text}`);
    }

    const result = await res.json();

    return {
      imageUrl: result.secure_url,
    };
  }
}
