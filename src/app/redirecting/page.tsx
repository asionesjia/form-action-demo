import { Redirector } from "./redirector";

export default async function RedirectingPage(props: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await props.searchParams;

  return <Redirector url={url} />;
}
