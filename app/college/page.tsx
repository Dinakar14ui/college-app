import Navbar from "../components/Navbar";
import Link from "next/link";
import { colleges } from "../lib/data";

export default function CollegesPage() {
  return (
    <>
      <Navbar />
      <main className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center">
        All Colleges
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {colleges.map((college) => (
          <Link
            key={college.id}
            href={`/college/${college.id}`}
            className="block border rounded-xl p-5 shadow-md bg-white hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-bold mb-2">{college.name}</h2>
            <p className="text-gray-600 mb-2">📍 {college.location}</p>
            <p className="text-gray-700 text-sm mb-3 line-clamp-2">{college.description}</p>
            <div className="flex items-center mb-3">
              <span className="text-yellow-500 mr-1">⭐</span>
              <span className="font-semibold">{college.rating}/5</span>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-medium">Courses: </span>
              {college.courses.slice(0, 2).join(", ")}
              {college.courses.length > 2 && ` +${college.courses.length - 2} more`}
            </div>
          </Link>
        ))}
      </div>
      </main>
    </>
  );
}
