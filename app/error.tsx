"use client"; // error boundaries must be client components

import { ErrorHero } from "@/components/sections/shared/ErrorHero";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  return <ErrorHero error={error} retry={retry} />;
}
