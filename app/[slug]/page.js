import { getPageBySlug, getPages } from "../../lib/api";

export async function generateStaticParams() {
  const pages = await getPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }) {
  const item = await getPageBySlug(params.slug);
  if (!item) return <main style={{ padding: 24 }}>Not found</main>;

  return (
    <main style={{ padding: 24, maxWidth: 720 }}>
      <h1>{item.title}</h1>
      <p style={{ whiteSpace: "pre-wrap" }}>{item.body}</p>
    </main>
  );
}
