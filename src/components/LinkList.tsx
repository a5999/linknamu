import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <ul className="flex flex-col gap-5">
      {links.map(({ id, title, url }) => (
        <li key={id}>
          <LinkCard id={id} title={title} url={url} />
        </li>
      ))}
    </ul>
  );
}
