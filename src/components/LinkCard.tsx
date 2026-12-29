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
      className="glass flex min-h-16 w-full items-center justify-center rounded-3xl px-6 py-4 text-center text-[17px] font-medium tracking-tight transition duration-300 ease-out hover:bg-(--glass-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:hover:-translate-y-0.5"
    >
      {title}
    </a>
  );
}
