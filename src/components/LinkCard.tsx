"use client";

import type { LinkItem } from "@/data/profile";

type Props = Pick<LinkItem, "id" | "title" | "url">;

export default function LinkCard({ id, title, url }: Props) {
  const isMail = url.startsWith("mailto:");

  return (
    // Route Handler로 이동하므로 next/link 대신 <a>를 사용한다.
    <a
      // 메일은 새 탭 없이 메일 앱을 바로 열고, 클릭 수만 따로 보낸다.
      href={isMail ? url : `/go/${id}`}
      target={isMail ? undefined : "_blank"}
      onClick={isMail ? () => navigator.sendBeacon(`/go/${id}`) : undefined}
      rel="noopener noreferrer"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition-colors hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-emerald-950"
    >
      {title}
    </a>
  );
}
