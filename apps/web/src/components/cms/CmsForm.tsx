"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

type Field =
  | { name: string; label: string; type: "text" | "textarea" | "number"; rows?: number; hint?: string }
  | { name: string; label: string; type: "checkbox"; hint?: string }
  | { name: string; label: string; type: "select"; options: string[]; hint?: string };

type ExistingGalleryImage = {
  key: string;
  url: string;
};

export function CmsForm(props: {
  type: "service" | "project" | "testimonial" | "galleryImage";
  id?: string;
  initial: Record<string, unknown>;
  fields: Field[];
  imageField?: string;
  galleryField?: string;
  existingGallery?: ExistingGalleryImage[];
  redirectTo: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, unknown>>(props.initial);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [pendingGalleryFiles, setPendingGalleryFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [galleryPreviewUrls, setGalleryPreviewUrls] = useState<string[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);

  const textFields = useMemo(
    () => props.fields.filter((field) => field.type !== "checkbox"),
    [props.fields],
  );
  const checkFields = useMemo(
    () => props.fields.filter((field) => field.type === "checkbox"),
    [props.fields],
  );

  function update(name: string, value: unknown) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function uploadImage(
    documentId: string,
    file: File,
    field: string,
    mode: "replace" | "append" = "replace",
  ) {
    const body = new FormData();
    body.set("file", file);
    body.set("documentId", documentId);
    body.set("field", field);
    body.set("mode", mode);
    const response = await fetch("/api/cms/upload", { method: "POST", body });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok) {
      throw new Error(data.error ?? "Upload failed");
    }
  }

  async function onSave(event: React.FormEvent) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      try {
        const response = await fetch("/api/cms/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: props.type,
            id: props.id,
            fields: values,
          }),
        });
        const data = (await response.json()) as { ok?: boolean; id?: string; error?: string };
        if (!response.ok) {
          setError(data.error ?? "Save failed");
          return;
        }

        const documentId = props.id ?? data.id;
        if (!documentId) {
          setError("Save succeeded but no document id was returned.");
          return;
        }

        const hasUploads = Boolean(pendingFile) || pendingGalleryFiles.length > 0;
        if (hasUploads) {
          setUploading(true);
          try {
            if (pendingFile && props.imageField) {
              await uploadImage(documentId, pendingFile, props.imageField, "replace");
            }
            if (props.galleryField && pendingGalleryFiles.length > 0) {
              for (const file of pendingGalleryFiles) {
                await uploadImage(documentId, file, props.galleryField, "append");
              }
            }
            setPendingFile(null);
            setPreviewUrl(null);
            setPendingGalleryFiles([]);
            setGalleryPreviewUrls([]);
            setMessage(props.id ? "Saved and images uploaded." : "Created with images.");
          } finally {
            setUploading(false);
          }
        } else {
          setMessage("Saved successfully.");
        }

        if (!props.id) {
          router.replace(`${props.redirectTo}/${documentId}`);
        }
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Save failed");
      }
    });
  }

  async function onUploadCover(file: File) {
    if (!props.id || !props.imageField) {
      setPendingFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setMessage(`Cover image ready: ${file.name}`);
      setError(null);
      return;
    }

    setUploading(true);
    setError(null);
    setMessage(null);
    try {
      await uploadImage(props.id, file, props.imageField, "replace");
      setMessage("Cover image uploaded.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function onUploadGallery(files: FileList | File[]) {
    const list = Array.from(files);
    if (list.length === 0) return;

    if (!props.id || !props.galleryField) {
      setPendingGalleryFiles((current) => [...current, ...list]);
      setGalleryPreviewUrls((current) => [...current, ...list.map((file) => URL.createObjectURL(file))]);
      setMessage(`${list.length} gallery image${list.length > 1 ? "s" : ""} ready to upload on Save.`);
      setError(null);
      return;
    }

    setUploading(true);
    setError(null);
    setMessage(null);
    try {
      for (const file of list) {
        await uploadImage(props.id, file, props.galleryField, "append");
      }
      setMessage(`Uploaded ${list.length} gallery image${list.length > 1 ? "s" : ""}.`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-[14px] border border-[rgba(191,160,106,0.32)] bg-white/90 px-3.5 py-3 text-sm text-[var(--color-text)] outline-none transition focus:border-[rgba(191,160,106,0.7)] focus:ring-2 focus:ring-[rgba(191,160,106,0.18)]";

  return (
    <form onSubmit={onSave} className="space-y-8">
      <div className="grid gap-5">
        {textFields.map((field) => {
          if (field.type === "select") {
            return (
              <label key={field.name} className="block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  {field.label}
                </span>
                <select
                  className={inputClass}
                  value={String(values[field.name] ?? "")}
                  onChange={(event) => update(field.name, event.target.value)}
                >
                  <option value="">Select…</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            );
          }

          if (field.type === "textarea") {
            return (
              <label key={field.name} className="block">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  {field.label}
                </span>
                <textarea
                  className={inputClass}
                  rows={field.rows ?? 4}
                  value={String(values[field.name] ?? "")}
                  onChange={(event) => update(field.name, event.target.value)}
                />
              </label>
            );
          }

          return (
            <label key={field.name} className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                {field.label}
              </span>
              <input
                type={field.type === "number" ? "number" : "text"}
                className={inputClass}
                value={String(values[field.name] ?? "")}
                onChange={(event) =>
                  update(
                    field.name,
                    field.type === "number" ? event.target.valueAsNumber : event.target.value,
                  )
                }
              />
            </label>
          );
        })}
      </div>

      {checkFields.length > 0 ? (
        <div className="rounded-[20px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.03)] p-4 sm:p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            Visibility options
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {checkFields.map((field) => (
              <label
                key={field.name}
                className="flex items-center gap-3 rounded-[14px] border border-[rgba(191,160,106,0.2)] bg-white/80 px-4 py-3 text-sm"
              >
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--color-primary)]"
                  checked={Boolean(values[field.name])}
                  onChange={(event) => update(field.name, event.target.checked)}
                />
                <span className="font-medium text-[var(--color-primary)]">{field.label}</span>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      {props.imageField ? (
        <div className="rounded-[20px] border border-dashed border-[rgba(191,160,106,0.45)] bg-[rgba(191,160,106,0.06)] p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            Cover image
          </div>
          <p className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.68)]">
            {props.id
              ? "Upload replaces the current cover image immediately."
              : "Select a cover image now, then click Save to create the item with the photo."}
          </p>

          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Selected cover preview"
              className="mt-4 h-40 w-full rounded-[16px] object-cover"
            />
          ) : null}

          <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.45)] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]">
            {pendingFile ? "Change cover" : "Choose cover image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading || pending}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void onUploadCover(file);
              }}
            />
          </label>
          {pendingFile ? (
            <div className="pt-3 text-xs text-[rgba(26,26,26,0.65)]">Selected: {pendingFile.name}</div>
          ) : null}
        </div>
      ) : null}

      {props.galleryField ? (
        <div className="rounded-[20px] border border-dashed border-[rgba(191,160,106,0.45)] bg-[rgba(191,160,106,0.06)] p-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            Project gallery
          </div>
          <p className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.68)]">
            A project can include multiple photos. Select several images at once — they are added to the gallery
            {props.id ? " immediately." : " when you click Save."}
          </p>

          {(props.existingGallery?.length || galleryPreviewUrls.length) ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {props.existingGallery?.map((image) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={image.key}
                  src={image.url}
                  alt="Existing gallery image"
                  className="h-28 w-full rounded-[14px] object-cover"
                />
              ))}
              {galleryPreviewUrls.map((url) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={url}
                  src={url}
                  alt="Pending gallery preview"
                  className="h-28 w-full rounded-[14px] object-cover ring-2 ring-[rgba(191,160,106,0.45)]"
                />
              ))}
            </div>
          ) : null}

          <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.45)] bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]">
            Add gallery images
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              disabled={uploading || pending}
              onChange={(event) => {
                const files = event.target.files;
                if (files?.length) void onUploadGallery(files);
                event.target.value = "";
              }}
            />
          </label>
          {pendingGalleryFiles.length > 0 ? (
            <div className="pt-3 text-xs text-[rgba(26,26,26,0.65)]">
              Pending: {pendingGalleryFiles.length} image{pendingGalleryFiles.length > 1 ? "s" : ""}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="sticky bottom-4 z-10 rounded-[18px] border border-[rgba(191,160,106,0.28)] bg-[color-mix(in_srgb,var(--color-bg)_88%,white)] p-4 shadow-[0_18px_50px_-30px_rgba(27,58,45,0.45)] backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={pending || uploading}
            className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)] disabled:opacity-60"
          >
            {pending || uploading ? "Saving…" : props.id ? "Save changes" : "Create item"}
          </button>
          {message ? (
            <span className="rounded-full border border-[rgba(27,58,45,0.18)] bg-[rgba(27,58,45,0.08)] px-3 py-1.5 text-sm text-[var(--color-primary)]">
              {message}
            </span>
          ) : null}
          {error ? (
            <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700">
              {error}
            </span>
          ) : null}
        </div>
      </div>
    </form>
  );
}
