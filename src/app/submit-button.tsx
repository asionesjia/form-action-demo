"use client";

import { useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { LoaderCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubmitButton() {
  const { pending } = useFormStatus();
  const router = useRouter();

  useEffect(() => {
    router.prefetch("/redirecting");
  }, [router]);

  return (
    <Button type="submit" disabled={pending}>
      {pending && <LoaderCircleIcon className="animate-spin" />}
      {pending ? "Submitting..." : "Submit"}
    </Button>
  );
}
