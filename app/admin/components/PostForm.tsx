"use client";

import { useActionState, useRef, useState } from "react";
import { marked } from "marked";
import { savePostAction } from "@/app/admin/actions";
import type { Post } from "@/lib/posts";

marked.setOptions({ breaks: true, gfm: true });

export default function PostForm({ post }: { post?: Post }) {
  const [state, action, pending] = useActionState(savePostAction, undefined);

  const [content, setContent] = useState(post?.content ?? "");
  const [coverImage, setCoverImage] = useState(post?.cover_image ?? "");
  const [showPreview, setShowPreview] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inlineFileRef = useRef<HTMLInputElement>(null);
  const coverFileRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Échec de l'upload.");
    }
    const data = await res.json();
    return data.url as string;
  }

  function insertAtCursor(text: string) {
    const el = textareaRef.current;
    if (!el) {
      setContent((c) => c + text);
      return;
    }
    const start = el.selectionStart ?? content.length;
    const end = el.selectionEnd ?? content.length;
    const next = content.slice(0, start) + text + content.slice(end);
    setContent(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + text.length;
      el.setSelectionRange(pos, pos);
    });
  }

  async function handleInlineImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const url = await uploadFile(file);
      insertAtCursor(`\n![Décrivez l'image](${url})\n`);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Échec de l'upload.");
    } finally {
      setUploading(false);
    }
  }

  async function handleCoverImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadError("");
    setUploading(true);
    try {
      const url = await uploadFile(file);
      setCoverImage(url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Échec de l'upload.");
    } finally {
      setUploading(false);
    }
  }

  const previewHtml = showPreview ? (marked.parse(content, { async: false }) as string) : "";

  return (
    <form action={action} className="flex flex-col gap-6">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="coverImage" value={coverImage} />

      {state?.error && (
        <p className="text-sm text-red-400 glass rounded-xl px-4 py-3">{state.error}</p>
      )}

      <div>
        <label htmlFor="title" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
          Titre
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={post?.title}
          placeholder="Titre de votre article"
          className="w-full rounded-xl px-4 py-3 text-lg font-bold text-slate-100 outline-none transition-colors duration-200 focus:border-blue-400"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
        />
      </div>

      <div>
        <label htmlFor="slug" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
          Adresse de l&apos;article (slug) — laissez vide pour la générer automatiquement
        </label>
        <input
          id="slug"
          name="slug"
          defaultValue={post?.slug}
          placeholder="mon-article"
          className="w-full rounded-xl px-4 py-2.5 text-sm text-slate-300 outline-none transition-colors duration-200 focus:border-blue-400"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
        />
      </div>

      <div>
        <label htmlFor="excerpt" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
          Extrait (affiché sur la liste des articles)
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={2}
          defaultValue={post?.excerpt}
          placeholder="Une courte phrase qui résume l'article..."
          className="w-full rounded-xl px-4 py-3 text-sm text-slate-300 outline-none transition-colors duration-200 focus:border-blue-400 resize-none"
          style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
        />
      </div>

      {/* ── Photo de couverture (optionnelle) ── */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
          Photo de couverture (optionnelle — utilisée pour la miniature et le partage)
        </label>
        <div className="flex items-center gap-3">
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverImage} alt="Couverture" className="w-24 h-16 object-cover rounded-lg" style={{ border: "1px solid var(--border)" }} />
          ) : (
            <div className="w-24 h-16 rounded-lg flex items-center justify-center text-slate-600 text-xs" style={{ background: "var(--glass-bg)", border: "1px dashed var(--border)" }}>
              Aucune
            </div>
          )}
          <button
            type="button"
            onClick={() => coverFileRef.current?.click()}
            disabled={uploading}
            className="glass text-sm text-slate-300 hover:text-slate-100 px-4 py-2 rounded-xl transition-colors duration-200 cursor-pointer disabled:opacity-50"
          >
            {coverImage ? "Changer la photo" : "Ajouter une photo"}
          </button>
          {coverImage && (
            <button
              type="button"
              onClick={() => setCoverImage("")}
              className="text-sm text-slate-500 hover:text-red-400 cursor-pointer"
            >
              Retirer
            </button>
          )}
          <input
            ref={coverFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCoverImage}
          />
        </div>
      </div>

      {/* ── Contenu ── */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="content" className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">
            Contenu de l&apos;article
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => inlineFileRef.current?.click()}
              disabled={uploading}
              className="glass text-xs font-semibold text-slate-300 hover:text-slate-100 px-3 py-1.5 rounded-lg transition-colors duration-200 cursor-pointer disabled:opacity-50"
            >
              {uploading ? "Envoi..." : "+ Photo à l'endroit du curseur"}
            </button>
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="glass text-xs font-semibold text-slate-300 hover:text-slate-100 px-3 py-1.5 rounded-lg transition-colors duration-200 cursor-pointer"
            >
              {showPreview ? "Édition" : "Aperçu"}
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-600 mb-2">
          Astuce : placez votre curseur à l&apos;endroit voulu dans le texte avant de cliquer sur &quot;+ Photo&quot; — elle s&apos;insère exactement là. Vous pouvez aussi utiliser **gras**, *italique*, et # Titre.
        </p>

        {uploadError && <p className="text-sm text-red-400 mb-2">{uploadError}</p>}

        {showPreview ? (
          <div
            className="article-content rounded-xl px-5 py-4 min-h-[320px]"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
            dangerouslySetInnerHTML={{ __html: previewHtml || "<p class='text-slate-600'>Rien à prévisualiser pour l'instant.</p>" }}
          />
        ) : (
          <textarea
            ref={textareaRef}
            id="content"
            name="content"
            required
            rows={16}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Écrivez votre article ici..."
            className="w-full rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-colors duration-200 focus:border-blue-400 font-mono leading-relaxed"
            style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
          />
        )}
        <input
          ref={inlineFileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleInlineImage}
        />
      </div>

      {/* ── SEO ── */}
      <div className="rounded-xl p-5" style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}>
        <h3 className="text-sm font-bold text-slate-200 mb-1">Référencement (SEO)</h3>
        <p className="text-xs text-slate-500 mb-4">
          Optionnel — laissez vide pour utiliser automatiquement le titre et l&apos;extrait.
        </p>
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor="seoTitle" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
              Titre SEO
            </label>
            <input
              id="seoTitle"
              name="seoTitle"
              defaultValue={post?.seo_title ?? ""}
              placeholder={post?.title || "Titre affiché dans Google"}
              className="w-full rounded-xl px-4 py-2.5 text-sm text-slate-300 outline-none transition-colors duration-200 focus:border-blue-400"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            />
          </div>
          <div>
            <label htmlFor="seoDescription" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
              Description SEO
            </label>
            <textarea
              id="seoDescription"
              name="seoDescription"
              rows={2}
              defaultValue={post?.seo_description ?? ""}
              placeholder="Description affichée dans les résultats de recherche (150-160 caractères)"
              className="w-full rounded-xl px-4 py-2.5 text-sm text-slate-300 outline-none transition-colors duration-200 focus:border-blue-400 resize-none"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            name="published"
            defaultChecked={post?.published === 1}
            className="w-4 h-4 accent-blue-500 cursor-pointer"
          />
          <span className="text-sm text-slate-300">Publier cet article</span>
        </label>

        <button
          type="submit"
          disabled={pending}
          className="bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-8 py-3 rounded-xl text-sm hover:opacity-85 transition-opacity duration-200 disabled:opacity-50 cursor-pointer"
        >
          {pending ? "Enregistrement..." : "Enregistrer"}
        </button>
      </div>
    </form>
  );
}
