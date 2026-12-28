import { useState, useRef, type DragEvent, type ChangeEvent } from 'react';
import { Upload, FileText, X, AlertCircle } from 'lucide-react';
import { ACCEPTED_ARTWORK_EXTENSIONS, ACCEPTED_ARTWORK_TYPES, formatFileSize } from '../data/catalog';

export interface UploadedArtwork {
  file: File;
  name: string;
  size: string;
  type: string;
  previewUrl: string | null;
}

interface ArtworkUploaderProps {
  id: string;
  label: string;
  helperText?: string;
  value: UploadedArtwork | null;
  onChange: (artwork: UploadedArtwork | null) => void;
}

export default function ArtworkUploader({
  id,
  label,
  helperText = 'Accepted formats: PDF, JPG, PNG (max 25 MB)',
  value,
  onChange,
}: ArtworkUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const processFile = (file: File | undefined) => {
    if (!file) return;
    setError(null);

    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    const validExt = ['pdf', 'jpg', 'jpeg', 'png'].includes(ext);
    const validMime = ACCEPTED_ARTWORK_TYPES.includes(file.type) || validExt;

    if (!validMime) {
      setError('Unsupported file format. Please upload a PDF, JPG, or PNG file.');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setError('File exceeds 25 MB limit. Please compress or share a smaller file.');
      return;
    }

    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }

    const isImage = file.type.startsWith('image/') || ['jpg', 'jpeg', 'png'].includes(ext);
    const previewUrl = isImage ? URL.createObjectURL(file) : null;

    onChange({
      file,
      name: file.name,
      size: formatFileSize(file.size),
      type: file.type || ext.toUpperCase(),
      previewUrl,
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    processFile(e.target.files?.[0]);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const handleRemove = () => {
    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }
    setError(null);
    onChange(null);
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-white mb-1.5">
        {label}
      </label>

      {!value ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`flex flex-col items-center justify-center text-center px-4 py-6 border border-dashed rounded-lg cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
            dragActive
              ? 'border-[#00D9FF] bg-[#087BFF]/15 shadow-[0_0_24px_-6px_rgba(0,217,255,0.4)]'
              : 'border-[#087BFF]/35 bg-[#080B12]/70 hover:border-[#00D9FF]/60 hover:bg-[#087BFF]/10'
          }`}
        >
          <Upload className="w-5 h-5 text-[#00D9FF] mb-2" />
          <p className="text-sm font-medium text-white">Click to upload or drag and drop</p>
          <p className="text-xs text-[#AAB4C5] mt-1">{helperText}</p>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 p-3 bg-[#080B12]/80 border border-[#087BFF]/35 rounded-lg">
          <div className="flex items-center gap-3 min-w-0">
            {value.previewUrl ? (
              <img
                src={value.previewUrl}
                alt={`Preview of ${value.name}`}
                className="w-12 h-12 rounded-md object-cover border border-white/15 shrink-0 bg-[#0D1424]"
              />
            ) : (
              <div className="w-12 h-12 rounded-md bg-[#0D1424] border border-[#087BFF]/30 flex items-center justify-center shrink-0 text-[#00D9FF]">
                <FileText className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{value.name}</p>
              <p className="text-xs text-[#AAB4C5] tabular-nums">{value.size}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="p-2 text-[#AAB4C5] hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors shrink-0 cursor-pointer"
            aria-label={`Remove ${value.name}`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPTED_ARTWORK_EXTENSIONS}
        onChange={handleFileChange}
        className="sr-only"
      />

      {error && (
        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1.5" role="alert">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
