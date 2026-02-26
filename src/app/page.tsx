import { NavigateForm } from "./navigate-form";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-md rounded-xl border bg-white p-8 shadow-sm dark:bg-zinc-950">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          Form Action Demo
        </h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Enter a URL below. After submitting, the form will wait 3 seconds,
          show a toast, and navigate to the specified page.
        </p>
        <NavigateForm />
      </main>
    </div>
  );
}
