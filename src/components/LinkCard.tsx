import type { LinkItem } from "@/data/profile";

type Props = Pick<LinkItem, "id" | "title" | "url"> & {
  count: number;
  onClick: () => void;
};

export default function LinkCard({ id, title, url, count, onClick }: Props) {
  const isMail = url.startsWith("mailto:");

  function handleClick() {
    // 메일은 /go/[id]를 거치지 않으므로 클릭 수만 따로 보낸다.
    if (isMail) navigator.sendBeacon(`/go/${id}`);
    onClick();
  }

  return (
    // Route Handler로 이동하므로 next/link 대신 <a>를 사용한다.
    <a
      href={isMail ? url : `/go/${id}`}
      target={isMail ? undefined : "_blank"}
      onClick={handleClick}
      rel="noopener noreferrer"
      className="glass grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl px-6 py-4 text-[17px] font-medium tracking-tight transition duration-300 ease-out hover:bg-(--glass-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:hover:-translate-y-0.5"
    >
      <span className="col-start-2 text-center">{title}</span>
      <span className="justify-self-end text-xs font-normal whitespace-nowrap text-muted tabular-nums">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
