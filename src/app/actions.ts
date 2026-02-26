"use server";

export async function navigateAction(
  _prevState: { url: string; timestamp: number } | null,
  formData: FormData,
) {
  const url = formData.get("url") as string;

  await new Promise((resolve) => setTimeout(resolve, 3000));

  return { url, timestamp: Date.now() };
}
