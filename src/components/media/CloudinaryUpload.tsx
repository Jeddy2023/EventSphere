"use client";

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { Upload, X, ImageIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast from "react-hot-toast";

interface CloudinaryUploadProps {
  onUpload: (result: { fileUrl: string; thumbnailUrl: string }) => void;
  accept?: string;
  folder?: string;
  label?: string;
  previewUrl?: string;
  className?: string;
}

export default function CloudinaryUpload({
  onUpload,
  accept = "image/*",
  folder = "eventsphere",
  label = "Upload Image",
  previewUrl,
  className,
}: CloudinaryUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(previewUrl || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    setUploading(true);
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    try {
      const result = await uploadToCloudinary(file, folder);
      const thumbnailUrl = result.secure_url.replace("/upload/", "/upload/w_400,c_fill,q_auto,f_auto/");
      onUpload({ fileUrl: result.secure_url, thumbnailUrl });
      toast.success("Image uploaded successfully");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed. Please try again.");
      setPreview("");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-medium text-white/70">{label}</p>

      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-video bg-white/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          {uploading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
            </div>
          )}
          {!uploading && (
            <button
              type="button"
              onClick={() => { setPreview(""); if (fileInputRef.current) fileInputRef.current.value = ""; }}
              className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200",
            isDragging
              ? "border-violet-500 bg-violet-500/10"
              : "border-white/10 hover:border-white/20 hover:bg-white/5"
          )}
        >
          {uploading ? (
            <Loader2 className="w-8 h-8 animate-spin text-violet-400" />
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Upload className="w-6 h-6 text-violet-400" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-white">
                  Drop your image here
                </p>
                <p className="text-xs text-white/40 mt-1">
                  or <span className="text-violet-400 underline">browse files</span> · PNG, JPG, WEBP up to 10MB
                </p>
              </div>
              <div className="flex items-center gap-2 text-white/30">
                <ImageIcon className="w-4 h-4" />
                <span className="text-xs">Recommended: 1280×720 or higher</span>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
