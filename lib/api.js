const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:1337';

// Normalize items to { id, title, slug, body } whether data is nested in .attributes or flat
function normalize(item) {
  const a = item.attributes || item;
  return {
    id: item.id,
    title: a.title ?? '',
    slug: a.slug ?? '',
    body: a.body ?? '',
  };
}

export async function getPages() {
  const res = await fetch(`${API_URL}/api/pages`, { cache: 'no-store' });
  const json = await res.json();
  const items = json.data || [];
  return items.map(normalize);
}

export async function getPageBySlug(slug) {
  const pages = await getPages();
  return pages.find(p => p.slug === slug) || null;
}
