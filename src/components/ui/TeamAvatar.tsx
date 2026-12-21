import Image from "next/image";
import type { TeamMember } from "@/lib/data/team";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => /^[A-Za-z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function TeamAvatar({
  member,
  className,
  sizes,
}: {
  member: TeamMember;
  className?: string;
  sizes: string;
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border-2 border-white",
        className
      )}
    >
      {member.photo ? (
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={member.name}
          className="flex h-full w-full items-center justify-center bg-primary/10 text-lg font-semibold text-primary"
        >
          {initials(member.name)}
        </div>
      )}
    </div>
  );
}
