import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {links.map(({ id, title }) => (
        <li key={id}>
          <LinkCard id={id} title={title} />
        </li>
      ))}
    </ul>
  );
}
