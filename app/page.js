import Link from "next/link";
import { getPages } from "../lib/api";

export default async function Home() {
  const pages = await getPages();
  return (
    <main style={{ padding: 24 }}>
      <h1>My Strapi Pages</h1>
      <ul>
        {pages.map((p) => (
          <li key={p.id}>
            <Link href={"/" + p.slug}>{p.title}</Link>
          </li>
        ))}
      </ul>
      {pages.length === 0 && (
        <p>No pages yet. Publish one in Strapi (with a slug).</p>
      )}
    </main>
  );
}
