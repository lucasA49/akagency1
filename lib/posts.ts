import "server-only";
import db from "@/lib/db";

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published: number;
  created_at: string;
  updated_at: string;
};

export type PostInput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  published: boolean;
};

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateUniqueSlug(title: string, excludeId?: number): string {
  const base = slugify(title) || "article";
  let slug = base;
  let counter = 2;
  while (true) {
    const existing = db
      .prepare("SELECT id FROM posts WHERE slug = ?")
      .get(slug) as { id: number } | undefined;
    if (!existing || existing.id === excludeId) break;
    slug = `${base}-${counter}`;
    counter++;
  }
  return slug;
}

export function getAllPosts(): Post[] {
  return db.prepare("SELECT * FROM posts ORDER BY created_at DESC").all() as Post[];
}

export function getPublishedPosts(): Post[] {
  return db
    .prepare("SELECT * FROM posts WHERE published = 1 ORDER BY created_at DESC")
    .all() as Post[];
}

/** Sert à masquer le lien « Blog » tant qu'aucun article n'est publié. */
export function hasPublishedPosts(): boolean {
  return db.prepare("SELECT 1 FROM posts WHERE published = 1 LIMIT 1").get() !== undefined;
}

export function getPostBySlug(slug: string): Post | undefined {
  return db.prepare("SELECT * FROM posts WHERE slug = ?").get(slug) as Post | undefined;
}

export function getPostById(id: number): Post | undefined {
  return db.prepare("SELECT * FROM posts WHERE id = ?").get(id) as Post | undefined;
}

export function createPost(input: PostInput): Post {
  const result = db
    .prepare(
      `INSERT INTO posts (slug, title, excerpt, content, cover_image, seo_title, seo_description, published)
       VALUES (@slug, @title, @excerpt, @content, @coverImage, @seoTitle, @seoDescription, @published)`
    )
    .run({
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      coverImage: input.coverImage,
      seoTitle: input.seoTitle,
      seoDescription: input.seoDescription,
      published: input.published ? 1 : 0,
    });
  return getPostById(Number(result.lastInsertRowid))!;
}

export function updatePost(id: number, input: PostInput): Post {
  db.prepare(
    `UPDATE posts SET
       slug = @slug,
       title = @title,
       excerpt = @excerpt,
       content = @content,
       cover_image = @coverImage,
       seo_title = @seoTitle,
       seo_description = @seoDescription,
       published = @published,
       updated_at = datetime('now')
     WHERE id = @id`
  ).run({
    id,
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    coverImage: input.coverImage,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    published: input.published ? 1 : 0,
  });
  return getPostById(id)!;
}

export function deletePost(id: number): void {
  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
}
