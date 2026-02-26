type PageProps = {
  params: Promise<{slug: string}>
}

export default async function Page({params}: PageProps) {
  const {slug} = await params
  await new Promise(resolve => setTimeout(resolve, 3000))
  return (
    <div>{slug}</div>
  )
}