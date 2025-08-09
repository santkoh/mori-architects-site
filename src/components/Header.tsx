import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 md:px-20 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">森建築設計室</Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
          <a href="#services" className="hover:text-gray-900">業務内容</a>
          <a href="#works" className="hover:text-gray-900">実績</a>
          <a href="#about" className="hover:text-gray-900">私たちについて</a>
          <a href="#contact" className="hover:text-gray-900">お問い合わせ</a>
        </nav>
      </div>
    </header>
  );
}
