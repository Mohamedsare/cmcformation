import { inscriptions, apprenants, messages, certificates } from "@/data/admin/mock-data";
import { formations } from "@/data/formations";

export interface SearchResult {
  label: string;
  subtitle: string;
  href: string;
}

export function globalSearch(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q || q.length < 2) return [];

  const results: SearchResult[] = [];

  inscriptions.forEach((i) => {
    if (
      i.name.toLowerCase().includes(q) ||
      i.id.toLowerCase().includes(q) ||
      i.formation.toLowerCase().includes(q)
    ) {
      results.push({
        label: i.name,
        subtitle: `Inscription · ${i.formation}`,
        href: `/dashboard/inscriptions?q=${encodeURIComponent(i.id)}`,
      });
    }
  });

  apprenants.forEach((a) => {
    if (
      a.name.toLowerCase().includes(q) ||
      a.id.toLowerCase().includes(q) ||
      a.formation.toLowerCase().includes(q)
    ) {
      results.push({
        label: a.name,
        subtitle: `Apprenant · ${a.formation}`,
        href: `/dashboard/apprenants?q=${encodeURIComponent(a.id)}`,
      });
    }
  });

  messages.forEach((m) => {
    if (
      m.name.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q)
    ) {
      results.push({
        label: m.subject,
        subtitle: `Message · ${m.name}`,
        href: `/dashboard/messages?id=${m.id}`,
      });
    }
  });

  certificates.forEach((c) => {
    if (
      c.apprenantName.toLowerCase().includes(q) ||
      c.certificateNumber.toLowerCase().includes(q) ||
      c.verificationCode.toLowerCase().includes(q)
    ) {
      results.push({
        label: c.certificateNumber,
        subtitle: `Certificat · ${c.apprenantName}`,
        href: `/dashboard/certificats`,
      });
    }
  });

  formations.forEach((f) => {
    if (
      f.name.toLowerCase().includes(q) ||
      f.domain.toLowerCase().includes(q)
    ) {
      results.push({
        label: f.name,
        subtitle: `Formation · ${f.domain}`,
        href: `/dashboard/formations?q=${encodeURIComponent(f.slug)}`,
      });
    }
  });

  return results.slice(0, 8);
}
