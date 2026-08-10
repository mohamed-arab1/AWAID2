import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-3xl font-bold text-ink">الصفحة غير موجودة</h1>
      <p className="mt-2 text-muted">Page not found</p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white"
      >
        الرئيسية / Home
      </Link>
    </div>
  );
}
