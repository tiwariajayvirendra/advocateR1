import React, { useRef, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';

interface ImageUploadFieldProps {
  label: string;
  value?: string;
  folder: 'portrait' | 'qualifications' | 'matters';
  aspectClass?: string;
  helperText?: string;
  onUpload: (file: File, folder: 'portrait' | 'qualifications' | 'matters') => Promise<string>;
  onChange: (url: string) => void;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  folder,
  aspectClass = 'w-28 h-28',
  helperText = 'JPG, PNG or WebP up to 3 MB',
  onUpload,
  onChange
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file?: File | null) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const url = await onUpload(file, folder);
      onChange(url);
    } catch (err: any) {
      setError(err?.message || 'Failed to upload image.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-[12px] font-medium text-[#334155]">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div
          className={`${aspectClass} rounded-lg overflow-hidden bg-[#F4F2ED] border border-[#DDD8CE] flex items-center justify-center shrink-0`}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <span className="text-[11px] text-[#94A3B8] text-center px-2">
              No image
            </span>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F1B2D] hover:bg-[#182942] text-white text-[12px] font-medium disabled:opacity-50 cursor-pointer"
            >
              {uploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-[#E2DDD4] text-[12px] text-[#64748B] hover:text-rose-700 hover:border-rose-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#64748B]">{helperText}</p>
          {error && <p className="text-[12px] text-rose-600">{error}</p>}
        </div>
      </div>
    </div>
  );
};
