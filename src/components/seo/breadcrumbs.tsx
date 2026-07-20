import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  /** href WITHOUT locale prefix. Omit for the current (last) item. */
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  locale: string;
  className?: string;
  showHome?: boolean;
}

export function Breadcrumbs({
  items,
  locale,
  className,
  showHome = true,
}: BreadcrumbsProps) {
  const fullItems: BreadcrumbItem[] = showHome
    ? [{ label: "Home", href: "" }, ...items]
    : items;

  // Schema items include absolute URLs for all but the current page
  const schemaItems = fullItems.map((item, i) => ({
    name: item.label,
    href: i < fullItems.length - 1 ? item.href : undefined,
  }));

  return (
    <>
      <JsonLd schema={breadcrumbSchema(schemaItems, locale)} />
      <nav
        aria-label="Breadcrumb"
        className={cn("flex items-center gap-1 text-[11px] text-muted-foreground/60", className)}
      >
        <ol className="flex items-center gap-1 flex-wrap" itemScope itemType="https://schema.org/BreadcrumbList">
          {fullItems.map((item, i) => {
            const isLast = i === fullItems.length - 1;
            const href = item.href !== undefined ? `/${locale}${item.href}` : null;
            const absoluteUrl = item.href !== undefined ? `${SITE_URL}/${locale}${item.href}` : null;

            return (
              <li
                key={i}
                className="flex items-center gap-1"
                itemScope
                itemType="https://schema.org/ListItem"
                itemProp="itemListElement"
              >
                {i > 0 && (
                  <ChevronRight
                    size={10}
                    className="text-muted-foreground/30 flex-shrink-0"
                    aria-hidden="true"
                  />
                )}

                {i === 0 && showHome ? (
                  <Home size={11} className="flex-shrink-0" aria-hidden="true" />
                ) : null}

                {!isLast && href ? (
                  <Link
                    href={href}
                    className="hover:text-muted-foreground transition-colors"
                    itemProp="item"
                  >
                    {absoluteUrl && <meta itemProp="id" content={absoluteUrl} />}
                    <span itemProp="name">{i === 0 && showHome ? null : item.label}</span>
                    {i === 0 && showHome && <span className="sr-only">Home</span>}
                  </Link>
                ) : (
                  <span
                    className="text-foreground/50"
                    aria-current="page"
                    itemProp="name"
                  >
                    {item.label}
                  </span>
                )}

                <meta itemProp="position" content={String(i + 1)} />
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
