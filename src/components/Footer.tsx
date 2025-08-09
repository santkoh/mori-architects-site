export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-20 py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-gray-900">森建築設計室</p>
          <p className="mt-1">長野県松本市 / 建築設計・監理</p>
        </div>
        <p className="text-gray-500">© {new Date().getFullYear()} Mori Architects. All rights reserved.</p>
      </div>
    </footer>
  );
}
