import { useRef, useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { assetUrl } from "../../utils/assetUrl";
import { validateImageFile, validatePdfFile } from "../../utils/validators";
import { uploadCover, removeCover, uploadMaterial, removeMaterial } from "../../api/topics";

// Admin only: add, replace or remove a topic's cover image and PDF.
export default function TopicFiles({ topic, onChange }) {
  const coverInput = useRef(null);
  const pdfInput = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function run(action, successMessage) {
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const data = await action();
      onChange(data.topic);
      setMessage(successMessage);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handlePick(e, validate, upload, successMessage) {
    const file = e.target.files[0];
    e.target.value = ""; // lets the same file be chosen again later
    if (!file) return;

    const problem = validate(file);
    if (problem) {
      setMessage("");
      return setError(problem);
    }
    run(() => upload(topic.id, file), successMessage);
  }

  return (
    <Card className="sm:p-8">
      <h2 className="text-xl font-bold text-slate-900">Cover image and study material</h2>
      <p className="mt-1 text-slate-600">
        The cover appears on the topic card. Students can open the PDF from the topic page.
      </p>

      <div className="mt-5 flex flex-col gap-3">
        <Alert>{error}</Alert>
        <Alert type="success">{message}</Alert>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* Cover image */}
        <div>
          <h3 className="mb-3 font-bold text-slate-800">Cover image</h3>
          {topic.cover_url ? (
            <img
              src={assetUrl(topic.cover_url)}
              alt="Current cover image"
              className="aspect-video w-full rounded-xl border border-slate-200 object-cover"
            />
          ) : (
            <div className="grid aspect-video w-full place-items-center rounded-xl border-2 border-dashed border-slate-300 text-sm text-slate-500">
              No cover image yet
            </div>
          )}
          <input
            ref={coverInput}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            aria-label="Cover image file"
            className="hidden"
            onChange={(e) => handlePick(e, validateImageFile, uploadCover, "Cover image updated.")}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => coverInput.current.click()} disabled={busy}>
              {topic.cover_url ? "Replace cover image" : "Upload cover image"}
            </Button>
            {topic.cover_url && (
              <Button
                size="sm"
                variant="danger"
                disabled={busy}
                onClick={() => run(() => removeCover(topic.id), "Cover image removed.")}
              >
                Remove cover image
              </Button>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-500">JPG, PNG or WebP, up to 2 MB.</p>
        </div>

        {/* PDF */}
        <div>
          <h3 className="mb-3 font-bold text-slate-800">Study material (PDF)</h3>
          {topic.file_url ? (
            <a
              href={assetUrl(topic.file_url)}
              target="_blank"
              rel="noopener noreferrer"
              className="block break-words rounded-xl border border-slate-200 bg-brand-50 p-4 font-bold text-brand-800 hover:bg-brand-100"
            >
              {topic.file_name}
            </a>
          ) : (
            <div className="grid min-h-24 place-items-center rounded-xl border-2 border-dashed border-slate-300 p-4 text-sm text-slate-500">
              No PDF yet
            </div>
          )}
          <input
            ref={pdfInput}
            type="file"
            accept="application/pdf"
            aria-label="PDF file"
            className="hidden"
            onChange={(e) => handlePick(e, validatePdfFile, uploadMaterial, "Study material updated.")}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => pdfInput.current.click()} disabled={busy}>
              {topic.file_url ? "Replace PDF" : "Upload PDF"}
            </Button>
            {topic.file_url && (
              <Button
                size="sm"
                variant="danger"
                disabled={busy}
                onClick={() => run(() => removeMaterial(topic.id), "Study material removed.")}
              >
                Remove PDF
              </Button>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-500">PDF files only, up to 10 MB.</p>
        </div>
      </div>
    </Card>
  );
}