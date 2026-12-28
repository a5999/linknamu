import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = Pick<Profile, "name" | "bio" | "image">;

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={192}
        height={192}
        priority
        className="size-48 rounded-full object-cover"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 break-keep text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
