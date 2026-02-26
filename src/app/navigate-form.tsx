"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { navigateAction } from "./actions";
import { Input } from "@/components/ui/input";
import { toastManager } from "@/components/ui/toast";
import { SubmitButton } from "./submit-button";

export function NavigateForm() {
  const router = useRouter();
  const [state, action] = useActionState(navigateAction, null);

  useEffect(() => {
    if (state?.url) {
      toastManager.add({
        title: `Navigating to ${state.url}`,
        type: "success",
      });

      router.push(`/redirecting?url=${encodeURIComponent(state.url)}`);
    }
  }, [state, router]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <label htmlFor="url" className="text-sm font-medium">
        Destination URL
      </label>
      <Input
        id="url"
        name="url"
        placeholder="e.g. /about or https://example.com"
        required
      />
      <SubmitButton />
    </form>
  );
}
