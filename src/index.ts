export { MakePhotosClient as default, MakePhotosClient } from "./client";

export type {
  MakePhotosConfig,
  GenerateParams,
  GenerateResult,
  RemoveBgParams,
  RemoveBgResult,
  CreditsBalance,
  CreditsInfo,
  UploadParams,
  UploadResult,
  SignedUploadParams,
  ApiErrorDetail,
} from "./types";

export {
  MakePhotosError,
  AuthenticationError,
  InsufficientCreditsError,
  API_ERROR_CODES,
} from "./errors";
