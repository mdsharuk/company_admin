"use client";

import React, { useState } from "react";
import { UploadOutlined } from "@ant-design/icons";
import MediaLibrary from "@/modules/@common/media-library";
import type { MediaItem } from "@/modules/@common/media-library";

export interface UploaderProps {
  value?: string;
  onChange?: (url: string) => void;
  accept?: string[];
  multiple?: boolean;
}

export default function Uploader({ value, onChange, accept, multiple = false }: UploaderProps) {
  const [mediaOpen, setMediaOpen] = useState(false);

  const handleSelect = (items: MediaItem[]) => {
    if (items.length > 0) {
      onChange?.(items[0].url);
    }
  };

  return (
    <>
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
        onClick={() => setMediaOpen(true)}
      >
        {value ? (
          <div className="space-y-2">
            <img src={value} alt="Uploaded" className="max-h-32 mx-auto rounded" />
            <p className="text-sm text-blue-600">Click to change</p>
          </div>
        ) : (
          <>
            <UploadOutlined size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-400">PNG, JPG up to 2MB</p>
          </>
        )}
      </div>

      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={handleSelect}
        multiple={multiple}
        accept={accept}
      />
    </>
  );
}
