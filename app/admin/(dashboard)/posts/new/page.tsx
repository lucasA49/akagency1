import PostForm from "@/app/admin/components/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-2xl font-black text-slate-100 mb-8">Nouvel article</h1>
      <PostForm />
    </div>
  );
}
