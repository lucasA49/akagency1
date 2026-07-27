import { notFound } from "next/navigation";
import PostForm from "@/app/admin/components/PostForm";
import { getPostById } from "@/lib/posts";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPostById(Number(id));

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-black text-slate-100 mb-8">Modifier l&apos;article</h1>
      <PostForm post={post} />
    </div>
  );
}
