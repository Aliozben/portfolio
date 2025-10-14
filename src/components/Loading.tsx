// src/components/Win95Loading.tsx
"use client"; // Bu bileşen DOM'da hemen görüneceği için CC olmalıdır

import Image from "next/image";

export function Loading() {
  return (
    <div className="flex items-center justify-center p-8 h-full">
      <Image
        src="/win95/hourglass_anim.gif"
        alt="Loading... Please wait"
        width={250}
        height={250}
        className="mx-auto"
      />
    </div>
  );
}
