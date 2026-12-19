"use client";

import ModerationPanel from "@/components/ModerationPanel";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  ADMIN_CATEGORIES,
  getSupabaseClient,
  photoUrl,
  SUPABASE_BUCKET,
  SUPABASE_TABLE,
  type PostRow,
} from "@/lib/supabase";

function slugify(s: string) {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function resizeImageIfNeeded(file: File): Promise<{ blob: Blob; ext: string }> {
  if (!file.type.startsWith("image/") || file.type === "image/webp") {
    return {
      blob: file,
      ext: file.name.split(".").pop()?.toLowerCase() || "webp",
    };
  }
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxW = 1200;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve({ blob: file, ext: file.name.split(".").pop() || "webp" });
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (b) => {
          if (b) resolve({ blob: b, ext: "webp" });
          else resolve({ blob: file, ext: file.name.split(".").pop() || "webp" });
        },
        "image/webp",
        0.85
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ blob: file, ext: file.name.split(".").pop() || "webp" });
    };
    img.src = url;
  });
}

export default function AdminPage() {
  const sb = getSupabaseClient();
  const [session, setSession] = useState<Session | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [rows, setRows] = useState<PostRow[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<string>(ADMIN_CATEGORIES[0]);
  const [order, setOrder] = useState<number>(0);
  const [readTime, setReadTime] = useState("6 min read");
  const [updated, setUpdated] = useState("December 2026");
  const [printable, setPrintable] = useState(true);
  const [excerpt, setExcerpt] = useState("");
  const [imgPath, setImgPath] = useState("");
  const [altText, setAltText] = useState("");
  const [bodyHtml, setBodyHtml] = useState("<p></p>");
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const toast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2600);
  };

  const loadList = useCallback(async () => {
    const { data } = await sb
      .from(SUPABASE_TABLE)
      .select("*")
      .order("featured_order", { ascending: true })
      .order("created_at", { ascending: false });
    setRows((data as PostRow[]) || []);
  }, [sb]);

  useEffect(() => {
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoadingSession(false);
      if (data.session) loadList();
    });
    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) loadList();
    });
    return () => subscription.unsubscribe();
  }, [sb, loadList]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    const { error } = await sb.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoggingIn(false);
    if (error) {
      setLoginError(error.message);
      return;
    }
    setPassword("");
    toast("Signed in ✓");
  };

  const handleLogout = async () => {
    await sb.auth.signOut();
    setRows([]);
    setFormOpen(false);
  };

  const openForm = (r: PostRow | null) => {
    setEditingId(r ? r.id : null);
    setTitle(r ? r.title : "");
    setSlug(r ? r.slug : "");
    setCategory(r ? r.category : ADMIN_CATEGORIES[0]);
    setOrder(r ? r.featured_order || 0 : 0);
    setReadTime((r && r.meta && r.meta.read) || "6 min read");
    setUpdated((r && r.meta && r.meta.updated) || "December 2026");
    setPrintable(r && r.meta ? !!r.meta.printable : true);
    setExcerpt(r ? r.excerpt || "" : "");
    setImgPath(r ? r.image_path || "" : "");
    setAltText(r ? r.alt_text || "" : "");
    setBodyHtml(r ? r.body_html || "" : "<p></p>");
    setPhotoFile(null);
    setFormError("");
    setFormOpen(true);
  };

  const handleDelete = async (r: PostRow) => {
    if (!window.confirm(`Delete “${r.title}”?`)) return;
    const { error } = await sb.from(SUPABASE_TABLE).delete().eq("id", r.id);
    if (error) {
      toast(`Delete failed: ${error.message}`);
      return;
    }
    toast("Deleted ✓");
    loadList();
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    try {
      const cleanSlug = slugify(slug);
      let finalImgPath = imgPath.trim();

      if (photoFile) {
        const { blob, ext } = await resizeImageIfNeeded(photoFile);
        const fileName = `${cleanSlug}.${ext}`;
        const { error: upErr } = await sb.storage
          .from(SUPABASE_BUCKET)
          .upload(fileName, blob, { upsert: true });
        if (upErr) throw upErr;
        finalImgPath = fileName;
      }

      const payload = {
        slug: cleanSlug,
        title: title.trim(),
        category,
        excerpt: excerpt.trim(),
        body: [],
        body_html: bodyHtml,
        image_path: finalImgPath,
        alt_text: altText.trim(),
        meta: {
          read: readTime.trim(),
          printable,
          updated: updated.trim(),
        },
        featured_order: Number(order) || 0,
      };

      const { error } = editingId
        ? await sb.from(SUPABASE_TABLE).update(payload).eq("id", editingId)
        : await sb.from(SUPABASE_TABLE).insert([payload]);

      if (error) throw error;
      setFormOpen(false);
      setEditingId(null);
      toast("Saved ✓");
      loadList();
    } catch (ex: unknown) {
      setFormError(ex instanceof Error ? ex.message : String(ex));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section>
      <div className="adm-wrap">
        <div className="adm-card">
          <h1 style={{ marginTop: 0, marginBottom: 16 }}>Money Moves Admin</h1>

          {loadingSession ? (
            <p style={{ color: "var(--ink-soft)" }}>Checking session…</p>
          ) : !session ? (
            <form onSubmit={handleLogin} style={{ maxWidth: 400 }}>
              <p style={{ color: "var(--ink-soft)" }}>
                Sign in with your Supabase account to add, edit, or delete
                articles.
              </p>
              {loginError && <div className="adm-err">{loginError}</div>}
              <div className="adm-field">
                <label htmlFor="adm-email">Email</label>
                <input
                  id="adm-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="adm-field">
                <label htmlFor="adm-password">Password</label>
                <input
                  id="adm-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="adm-btn" disabled={loggingIn}>
                {loggingIn ? "Signing in…" : "Sign in"}
              </button>
            </form>
          ) : (
            <div>
              <div className="adm-head">
                <span style={{ fontWeight: 600 }}>
                  Signed in as {session.user.email}
                </span>
                <div className="adm-btns">
                  <button
                    type="button"
                    className="adm-btn"
                    onClick={() => openForm(null)}
                  >
                    + Add article
                  </button>
                  <button
                    type="button"
                    className="adm-btn ghost"
                    onClick={handleLogout}
                  >
                    Sign out
                  </button>
                </div>
              </div>

              {formOpen && (
                <form className="adm-card" onSubmit={handleSave}>
                  <h2 style={{ marginTop: 0, marginBottom: 14 }}>
                    {editingId ? "Edit article" : "Add article"}
                  </h2>
                  {formError && <div className="adm-err">{formError}</div>}

                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-title">Title</label>
                      <input
                        id="af-title"
                        type="text"
                        value={title}
                        onChange={(e) => {
                          const v = e.target.value;
                          setTitle(v);
                          if (editingId === null) setSlug(slugify(v));
                        }}
                        required
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-slug">Slug</label>
                      <input
                        id="af-slug"
                        type="text"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-cat">Category</label>
                      <select
                        id="af-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        {ADMIN_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-order">Featured order</label>
                      <input
                        id="af-order"
                        type="number"
                        value={order}
                        onChange={(e) =>
                          setOrder(parseInt(e.target.value, 10) || 0)
                        }
                      />
                    </div>
                  </div>

                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-read">
                        Read time (e.g. 6 min read)
                      </label>
                      <input
                        id="af-read"
                        type="text"
                        value={readTime}
                        onChange={(e) => setReadTime(e.target.value)}
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-updated">Updated label</label>
                      <input
                        id="af-updated"
                        type="text"
                        value={updated}
                        onChange={(e) => setUpdated(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="adm-field">
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <input
                        id="af-printable"
                        type="checkbox"
                        checked={printable}
                        onChange={(e) => setPrintable(e.target.checked)}
                      />
                      Includes free printable
                    </label>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="af-excerpt">Excerpt</label>
                    <textarea
                      id="af-excerpt"
                      rows={2}
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                    />
                  </div>

                  <div className="adm-grid2">
                    <div className="adm-field">
                      <label htmlFor="af-photo">Upload photo (optional)</label>
                      <input
                        id="af-photo"
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          setPhotoFile(
                            e.target.files && e.target.files[0]
                              ? e.target.files[0]
                              : null
                          )
                        }
                      />
                    </div>
                    <div className="adm-field">
                      <label htmlFor="af-imgpath">
                        Image filename in bucket
                      </label>
                      <input
                        id="af-imgpath"
                        type="text"
                        placeholder="savings-jar.webp"
                        value={imgPath}
                        onChange={(e) => setImgPath(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="af-alt">Alt text</label>
                    <input
                      id="af-alt"
                      type="text"
                      value={altText}
                      onChange={(e) => setAltText(e.target.value)}
                    />
                  </div>

                  <div className="adm-field">
                    <label htmlFor="af-bodyhtml">Article body HTML</label>
                    <textarea
                      id="af-bodyhtml"
                      rows={10}
                      value={bodyHtml}
                      onChange={(e) => setBodyHtml(e.target.value)}
                    />
                  </div>

                  <div className="adm-btns">
                    <button
                      type="submit"
                      className="adm-btn"
                      disabled={saving}
                    >
                      {saving ? "Saving…" : "Save article"}
                    </button>
                    <button
                      type="button"
                      className="adm-btn ghost"
                      onClick={() => {
                        setFormOpen(false);
                        setEditingId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div>
                {rows.map((r) => (
                  <div key={r.id} className="adm-row">
                    <img src={photoUrl(r.image_path)} alt="" />
                    <div className="adm-info">
                      <b>{r.title}</b>
                      <span>
                        {r.category} · order {r.featured_order}
                      </span>
                    </div>
                    <div className="adm-btns">
                      <button
                        type="button"
                        className="adm-btn ghost sm"
                        onClick={() => openForm(r)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="adm-btn danger sm"
                        onClick={() => handleDelete(r)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <ModerationPanel site="money-moves" />
        </div>
      </div>

      {toastMsg && (
        <div className="toast show" role="status">
          {toastMsg}
        </div>
      )}
    </section>
  );
}
