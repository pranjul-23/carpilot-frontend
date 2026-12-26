// src/services/upload.service.ts
import { apiClient } from "@/lib/axios";
import { API_ENDPOINTS } from "@/constants/endpoints";
import type { ApiResponse } from "@/types/auth";

export interface UploadedFileResponse {
  uploadUrl: string;
  objectKey: string;
  expiresIn: number;
}

export const uploadLicenseDoc = async (file: File): Promise<string> => {
  const { data } = await apiClient.post<ApiResponse<UploadedFileResponse>>(
    API_ENDPOINTS.UPLOADS.LICENSE,
    { contentType: file.type, fileSize: file.size },
  );
  const { uploadUrl, objectKey } = data.data;

  // 2. Upload file bytes directly to Oracle Cloud Object Storage
  const ociResponse = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

  if (!ociResponse.ok) {
    throw new Error("Failed to upload document to Oracle Cloud Storage.");
  }

  return objectKey;
};
