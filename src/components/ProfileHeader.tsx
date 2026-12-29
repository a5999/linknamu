import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = Pick<Profile, "name" | "bio" | "image">;

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="avatar-depth size-32 rounded-full border-4 border-(--glass-border) object-cover"
      />
      <h1 className="mt-7 text-[28px] leading-tight font-semibold tracking-tight">{name}</h1>
      <p className="mt-3 text-base leading-relaxed break-keep text-muted">{bio}</p>
    </header>
  );
}
