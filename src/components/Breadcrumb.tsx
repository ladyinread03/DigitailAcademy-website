import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span className="text-gray-300">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-[#0D3B44] transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-[#0D3B44] font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
