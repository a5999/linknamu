"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const response = await fetch("/api/clicks", { signal: controller.signal });
        if (!response.ok) return;
        const saved: ClickCounts = await response.json();
        // 응답을 기다리는 동안 누른 클릭이 화면에서 줄어들지 않게 큰 값을 쓴다.
        setCounts((shown) =>
          Object.fromEntries(
            Object.entries(saved).map(([id, count]) => [id, Math.max(count, shown[id] ?? 0)]),
          ),
        );
      } catch {
        // 불러오지 못하면 0회로 두고 링크는 그대로 쓸 수 있게 한다.
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    setCounts((shown) => ({ ...shown, [id]: (shown[id] ?? 0) + 1 }));
  }

  return (
    <ul className="flex flex-col gap-5">
      {links.map(({ id, title, url }) => (
        <li key={id}>
          <LinkCard
            id={id}
            title={title}
            url={url}
            count={counts[id] ?? 0}
            onClick={() => handleClick(id)}
          />
        </li>
      ))}
    </ul>
  );
}
