"use client";

import { deletePostAction } from "@/app/admin/actions";

export default function DeletePostButton({ id, title }: { id: number; title: string }) {
  return (
    <form
      action={deletePostAction}
      onSubmit={(e) => {
        if (!confirm(`Supprimer l'article "${title}" ? Cette action est irréversible.`)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="glass text-sm text-red-400 hover:text-red-300 px-3 py-2 rounded-xl transition-colors duration-200 cursor-pointer"
      >
        Supprimer
      </button>
    </form>
  );
}
