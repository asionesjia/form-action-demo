"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

export function Redirector({ url }: { url?: string }) {
  const router = useRouter();

  useEffect(() => {
    if (url) {
      if (url.startsWith("http")) {
        window.location.href = url;
      } else {
        router.replace(url);
      }
    }
  }, [url, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3">
      <Spinner className="size-6 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">Redirecting to {url}...</p>
    </div>
  );
}
