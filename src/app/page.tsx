import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    // 모바일은 화면 전체, sm 이상은 와이어프레임처럼 둥근 테두리 프레임으로 표시한다.
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-32 px-8 py-14 sm:my-10 sm:min-h-[800px] sm:flex-none sm:gap-40 sm:rounded-[2.5rem] sm:border-2 sm:border-zinc-300 sm:px-14 dark:sm:border-zinc-700">
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <LinkList links={profile.links} />
    </main>
  );
}
