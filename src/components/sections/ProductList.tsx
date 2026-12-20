import Link from 'next/link';
import { ArrowUpRight } from '@/components/icons';
import { products } from '@/lib/site';

export function ProductList({ mode = 'full' }: { mode?: 'index' | 'full' }) {
  if (mode === 'index') {
    return (
      <div className="border-y border-[#d5deeb]">
        {products.map((product) => {
          const icon = 'icon' in product ? product.icon : undefined;
          const index = 'index' in product ? product.index : undefined;
          const surface = product.surface;

          return (
            <Link
              key={product.id}
              href={`/products#${product.id}`}
              className="hover-rule group grid gap-3 border-b border-[#d5deeb] py-7 last:border-b-0 md:grid-cols-[4.5rem_minmax(0,1.2fr)_minmax(0,0.9fr)_auto] md:items-start md:gap-8 md:px-2"
            >
              <span className="text-lg font-semibold tabular-nums tracking-tight text-[#1c4d8f]">{index}</span>
              <div className="flex items-start gap-3">
                {icon ? (
                  <img src={icon} alt="" width={36} height={36} className="mt-0.5 size-9 shrink-0 rounded-lg" />
                ) : null}
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{product.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{surface}</p>
                </div>
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{product.summary}</p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[#12315c]">
                Details
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className="product-stage border-y border-[#d5deeb]">
      {products.map((product) => {
        const screenshots = 'screenshots' in product ? product.screenshots : undefined;
        const details = 'details' in product ? product.details : undefined;
        const icon = 'icon' in product ? product.icon : undefined;
        const index = 'index' in product ? product.index : undefined;
        const surface = product.surface;
        const screenshotNote = 'screenshotNote' in product ? product.screenshotNote : undefined;

        return (
          <article
            key={product.id}
            id={product.id}
            className="scroll-mt-24 border-b border-[#d5deeb] py-10 last:border-b-0 md:px-2 md:py-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
              <div className="max-w-xl">
                <div className="flex items-start gap-3">
                  {index ? (
                    <span className="mt-1.5 text-lg font-semibold tabular-nums tracking-tight text-[#1c4d8f]">{index}</span>
                  ) : null}
                  {icon ? (
                    <img src={icon} alt="" width={40} height={40} className="size-10 shrink-0 rounded-lg" />
                  ) : null}
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{product.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{surface}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{product.summary}</p>
                {details ? (
                  <dl className="mt-6 space-y-3">
                    {details.map((item) => (
                      <div key={item.label} className="grid gap-1 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{item.label}</dt>
                        <dd className="text-sm leading-6">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-[#12315c]"
              >
                {product.cta}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            {screenshots ? (
              <div className="mt-8">
                {screenshotNote ? (
                  <p className="mb-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">{screenshotNote}</p>
                ) : null}
                <div className="product-plates">
                  {screenshots.map((shot, shotIndex) => (
                    <figure key={shot.src} className="product-plate" tabIndex={0}>
                      <figcaption className="product-plate-label">
                        <span>{String(shotIndex + 1).padStart(2, '0')}</span>
                        {shot.caption}
                      </figcaption>
                      <img src={shot.src} alt={shot.alt} />
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
