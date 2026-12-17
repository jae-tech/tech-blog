"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { PostStatus } from "@/lib/supabase/types";

interface PostRowActionsProps {
  postId: string;
  title: string;
  status: PostStatus;
}

const actionClass =
  "text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)] disabled:opacity-50";

export function PostRowActions({ postId, title, status }: PostRowActionsProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 삭제 확인 상태는 잠시 후 자동으로 해제
  useEffect(() => {
    if (!confirmingDelete) return;
    const timer = setTimeout(() => setConfirmingDelete(false), 4000);
    return () => clearTimeout(timer);
  }, [confirmingDelete]);

  function run(request: () => Promise<Response>, failMessage: string) {
    setError(null);
    startTransition(async () => {
      try {
        const res = await request();
        if (!res.ok) throw new Error(failMessage);
        router.refresh();
      } catch {
        setError(failMessage);
      }
    });
  }

  function changeStatus(next: PostStatus) {
    run(
      () =>
        fetch(`/api/admin/posts/${postId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: next }),
        }),
      "상태 변경 실패",
    );
  }

  function remove() {
    if (!confirmingDelete) {
      setConfirmingDelete(true);
      return;
    }
    setConfirmingDelete(false);
    run(
      () => fetch(`/api/admin/posts/${postId}`, { method: "DELETE" }),
      "삭제 실패",
    );
  }

  return (
    <div className="flex items-center gap-3">
      {error && (
        <span role="alert" className="text-xs text-[var(--destructive)]">
          {error}
        </span>
      )}
      {status === "published" ? (
        <button
          type="button"
          disabled={pending}
          onClick={() => changeStatus("draft")}
          className={actionClass}
          aria-label={`${title} 발행 취소`}
        >
          발행 취소
        </button>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => changeStatus("published")}
          className={actionClass}
          aria-label={`${title} 발행`}
        >
          발행
        </button>
      )}
      <button
        type="button"
        disabled={pending}
        onClick={remove}
        className={
          confirmingDelete
            ? "text-xs font-medium text-[var(--destructive)]"
            : actionClass
        }
        aria-label={confirmingDelete ? `${title} 삭제 확인` : `${title} 삭제`}
      >
        {confirmingDelete ? "정말 삭제" : "삭제"}
      </button>
    </div>
  );
}
