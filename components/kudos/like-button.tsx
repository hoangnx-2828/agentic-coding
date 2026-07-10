"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleHeart } from "@/app/kudos/heart-actions";

interface LikeButtonProps {
  kudoId: number;
  hearts: number;
  likedByMe: boolean;
}

/** Like Kudos — heart toggle with optimistic count. */
export default function LikeButton({ kudoId, hearts, likedByMe }: LikeButtonProps) {
  const router = useRouter();
  const [liked, setLiked] = useState(likedByMe);
  const [count, setCount] = useState(hearts);
  const [, startTransition] = useTransition();

  const onClick = () => {
    // Optimistic flip; server action reconciles via revalidatePath.
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    startTransition(async () => {
      const res = await toggleHeart(kudoId);
      if ("error" in res) {
        // Roll back on failure.
        setLiked(!next);
        setCount((c) => c + (next ? -1 : 1));
        // Liking requires a signed-in Sunner.
        if (res.error === "auth-required") router.push("/login");
      }
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={liked}
      className="group flex items-center gap-1.5 text-lg font-bold text-[#1a1a1a]"
    >
      {count.toLocaleString("vi-VN")}
      <span
        className={`transition-transform group-active:scale-125 ${liked ? "text-red-500" : "text-[#b9b0a0]"}`}
        aria-hidden
      >
        ♥
      </span>
    </button>
  );
}
