import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#f2f2f3] px-4">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 text-center tracking-tight">
        404 - Page Not Found
      </h1>
      <Link
        href="/"
        className="bg-[#8064f4] hover:bg-[#6e52e0] text-white font-semibold py-3 px-8 rounded-2xl text-sm sm:text-base transition-colors shadow-sm"
      >
        Меню
      </Link>
    </div>
  );
}