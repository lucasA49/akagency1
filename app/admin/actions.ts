"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { verifyPassword } from "@/lib/auth";
import { createSession, deleteSession } from "@/lib/session";
import { verifySession } from "@/lib/dal";
import { isLockedOut, recordFailedAttempt, clearAttempts } from "@/lib/rate-limit";
import {
  createPost,
  updatePost,
  deletePost,
  generateUniqueSlug,
  getPostById,
} from "@/lib/posts";

async function getClientKey(): Promise<string> {
  const headersList = await headers();
  return (
    headersList.get("x-forwarded-for")?.split(",")[0].trim() ||
    headersList.get("x-real-ip") ||
    "unknown"
  );
}

export type LoginState = { error?: string } | undefined;

export async function loginAction(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const clientKey = await getClientKey();

  const lockedForSeconds = isLockedOut(clientKey);
  if (lockedForSeconds) {
    const minutes = Math.ceil(lockedForSeconds / 60);
    return {
      error: `Trop de tentatives échouées. Réessayez dans ${minutes} minute${minutes > 1 ? "s" : ""}.`,
    };
  }

  const password = String(formData.get("password") ?? "");

  if (!password) {
    return { error: "Mot de passe requis." };
  }

  const valid = await verifyPassword(password);
  if (!valid) {
    recordFailedAttempt(clientKey);
    return { error: "Mot de passe incorrect." };
  }

  clearAttempts(clientKey);
  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await verifySession();
  await deleteSession();
  redirect("/admin/login");
}

export type SavePostState = { error?: string } | undefined;

export async function savePostAction(
  _prevState: SavePostState,
  formData: FormData
): Promise<SavePostState> {
  await verifySession();

  const idRaw = formData.get("id");
  const id = idRaw ? Number(idRaw) : null;

  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const coverImage = String(formData.get("coverImage") ?? "").trim() || null;
  const seoTitle = String(formData.get("seoTitle") ?? "").trim() || null;
  const seoDescription = String(formData.get("seoDescription") ?? "").trim() || null;
  const published = formData.get("published") === "on";
  const customSlug = String(formData.get("slug") ?? "").trim();

  if (!title) {
    return { error: "Le titre est requis." };
  }
  if (!content) {
    return { error: "Le contenu est requis." };
  }

  const slug = generateUniqueSlug(customSlug || title, id ?? undefined);

  const input = {
    title,
    slug,
    excerpt,
    content,
    coverImage,
    seoTitle,
    seoDescription,
    published,
  };

  let postId: number;
  if (id) {
    if (!getPostById(id)) {
      return { error: "Article introuvable." };
    }
    updatePost(id, input);
    postId = id;
  } else {
    const created = createPost(input);
    postId = created.id;
  }

  revalidatePath("/admin");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  // Le lien « Blog » du menu dépend des articles publiés : on régénère tout le site.
  revalidatePath("/", "layout");

  redirect(`/admin/posts/${postId}`);
}

export async function deletePostAction(formData: FormData) {
  await verifySession();
  const id = Number(formData.get("id"));
  const post = getPostById(id);
  if (post) {
    deletePost(id);
    revalidatePath("/admin");
    revalidatePath("/blog");
    revalidatePath("/", "layout");
  }
  redirect("/admin");
}
