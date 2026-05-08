import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          College Finder
        </Link>
        <div className="space-x-4">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/college" className="hover:underline">
            Colleges
          </Link>
          <Link href="/compare" className="hover:underline">
            Compare
          </Link>
        </div>
      </div>
    </nav>
  );
}
