import { useState } from 'react';
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import {
  deleteStorageImage,
  uploadCompanyImage,
  validateImageFile,
} from '../../services/storage';

export default function AdminImageUploader({
  folder = 'products',
  entityId = 'general',
  images = [],
  maxImages = 6,
  onChange,
}) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  async function handleFileSelect(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (files.length === 0) return;

    setError('');
    if (images.length + files.length > maxImages) {
      setError(`You can attach up to ${maxImages} images.`);
      return;
    }

    for (const file of files) {
      const validationMsg = validateImageFile(file);
      if (validationMsg) {
        setError(validationMsg);
        return;
      }
    }

    setUploading(true);
    setProgress(0);
    try {
      const uploaded = [];
      for (const file of files) {
        const result = await uploadCompanyImage({
          folder,
          entityId,
          file,
          onProgress: (pct) => setProgress(pct),
        });
        uploaded.push(result);
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }

  async function handleRemove(index) {
    const target = images[index];
    if (target?.path) {
      await deleteStorageImage(target.path);
    }
    onChange(images.filter((_, i) => i !== index));
  }

  function handleAltChange(index, nextAlt) {
    onChange(images.map((img, i) => (i === index ? { ...img, alt: nextAlt } : img)));
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-semibold text-brand-forest">
          Images ({images.length}/{maxImages})
        </label>
        <span className="text-xs text-brand-muted">JPG, PNG, or WebP — max 5 MB each</span>
      </div>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-border bg-brand-offwhite px-4 py-6 text-center transition hover:border-brand-leaf hover:bg-brand-subtle">
        <UploadCloud className="mb-2 h-7 w-7 text-brand-leaf" aria-hidden="true" />
        <span className="text-sm font-semibold text-brand-forest">
          {uploading ? `Uploading... ${progress}%` : 'Click to upload images to Firebase Storage'}
        </span>
        <span className="mt-1 text-xs text-brand-muted">
          Supports multiple selection up to {maxImages} images
        </span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={maxImages > 1}
          disabled={uploading || images.length >= maxImages}
          onChange={handleFileSelect}
          className="sr-only"
        />
      </label>

      {uploading ? (
        <div className="h-2 w-full overflow-hidden rounded-full bg-brand-subtle">
          <div
            className="h-full bg-brand-forest transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}

      {images.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {images.map((img, idx) => (
            <div
              key={`${img.url}-${idx}`}
              className="flex items-start gap-3 rounded-xl border border-brand-border bg-white p-3"
            >
              <img
                src={img.url}
                alt={img.alt || 'Preview'}
                className="h-16 w-20 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <input
                  type="text"
                  value={img.alt || ''}
                  onChange={(e) => handleAltChange(idx, e.target.value)}
                  placeholder="Descriptive alt text"
                  className="w-full rounded-md border border-brand-border px-2 py-1 text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove image</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs text-brand-muted">
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span>No images attached yet.</span>
        </div>
      )}
    </div>
  );
}
