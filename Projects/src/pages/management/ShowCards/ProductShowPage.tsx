import ProductCards from '@/components/productManagement/cardFeatures/ProductCards';
import {
  ArrowLeft,
  ChevronRight,
  FolderTree,
  Layers,
  PackageSearch,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';

function formatSlug(slug?: string): string {
  if (!slug) return 'General';
  return decodeURIComponent(slug)
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function ProductShowPage() {
  const navigate = useNavigate();
  const { category, sub_category, product_id, product_item_id } = useParams<{
    category?: string;
    sub_category?: string;
    product_id?: string;
    product_item_id?: string;
  }>();

  const parsedProductId = Number(product_id);
  const parsedItemId = Number(product_item_id);
  const hasValidParams =
    Number.isInteger(parsedProductId) &&
    parsedProductId > 0 &&
    Number.isInteger(parsedItemId) &&
    parsedItemId > 0;

  const categoryLabel = formatSlug(category);
  const subCategoryLabel = formatSlug(sub_category);

  return (
    <section className="min-h-[calc(100vh-9.5rem)] rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        {/* Top context & navigation header */}
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
            >
              <Link
                to="/admin/categories"
                className="transition-colors hover:text-slate-900"
              >
                Admin
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="truncate">{categoryLabel}</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="truncate text-slate-700">{subCategoryLabel}</span>
              {hasValidParams && (
                <>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  <span className="font-semibold text-sky-600">
                    Item #{parsedItemId}
                  </span>
                </>
              )}
            </nav>

            <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
              <h1 className="m-0 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                Product Card Preview
              </h1>
              {hasValidParams && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums">
                  <Layers className="h-3.5 w-3.5 text-sky-500" />
                  Product #{parsedProductId} · Variant #{parsedItemId}
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            <Link
              to="/admin/categories"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-slate-800"
            >
              <FolderTree className="h-3.5 w-3.5" />
              Categories
            </Link>
          </div>
        </header>

        {/* Centered card showcase stage */}
        <div className="relative flex min-h-[34rem] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-100/90 via-slate-100/60 to-white px-4 py-8 shadow-inner sm:px-8 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-45"
          />

          <div className="relative z-10 w-full">
            {hasValidParams ? (
              <ProductCards
                productId={parsedProductId}
                productItemId={parsedItemId}
              />
            ) : (
              <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600">
                  <PackageSearch className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">
                  Product item not selected
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Choose a valid product and variant from the sidebar menu to
                  preview its product card.
                </p>
                <Link
                  to="/admin/categories"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-400"
                >
                  Go to Categories
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductShowPage;
