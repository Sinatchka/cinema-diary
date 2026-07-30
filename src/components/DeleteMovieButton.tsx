"use client";

import type { SyntheticEvent } from "react";
import { Trash2 } from "lucide-react";

type DeleteMovieButtonProps = {
  action: () => Promise<void>;
};

export default function DeleteMovieButton({ action }: DeleteMovieButtonProps) {
  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    //type says: this is a React event coming from an HTML form
    const confirmed = window.confirm(
      "Are you sure you want to delete this movie?",
    );

    if (!confirmed) {
      event.preventDefault();
    }
  }

  return (
    <form action={action} onSubmit={handleSubmit}>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl border border-red-900/60 bg-red-950/20 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:border-red-700 hover:bg-red-950/40"
      >
        <Trash2 size={16} />
        Delete
      </button>
    </form>
  );
}
