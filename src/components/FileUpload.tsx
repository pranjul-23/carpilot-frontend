"use client";
import { type ChangeEvent, useState } from "react";
import { uploadLicenseDoc } from "@/services/upload.service";

interface FileUpload {
  onUploadSuccess: (objectKey: string) => void;
}

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

export default function FileUpload({ onUploadSuccess }: FileUpload) {
  const [isUploading, setIsUploading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setError("File size must be under 2 MB.");
      setFileName("");
      onUploadSuccess("");
      return;
    }

    setIsUploading(true);
    setError("");
    try {
      const objectKey = await uploadLicenseDoc(file);
      setFileName(file.name);
      onUploadSuccess(objectKey);
    } catch (error: unknown) {
      console.error(error);
      setError(error instanceof Error ? error?.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  };
  return (
    <div>
      <input
        type="file"
        accept="image/jpeg,image/png,application/pdf"
        disabled={isUploading}
        className="mt-1 w-full rounded-sm border p-2 disabled:cursor-not-allowed disabled:opacity-60"
        onChange={handleFileChange}
      />

      {isUploading && (
        <p className="mt-1 text-sm text-slate-500">Uploading...</p>
      )}
      {fileName && !isUploading && (
        <p className="mt-1.5 text-xs text-emerald-600">Uploaded: {fileName}</p>
      )}
      {error && (
        <p className="mt-1 text-sm font-medium text-red-500">{error}</p>
      )}
    </div>
  );
}
