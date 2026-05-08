import Link from "next/link";

interface College {
  id: string;
  name: string;
  location: string;
  description: string;
  rating: number;
  courses: string[];
}

export default function CollegeCard({ college }: { college: College }) {
  return (
    <div className="border rounded-xl p-5 shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-2">
        {college.name}
      </h2>

      <p className="text-gray-600 mb-1">
        📍 {college.location}
      </p>

      <p className="text-gray-700 mb-2 text-sm">
        {college.description}
      </p>

      <div className="flex items-center mb-2">
        <span className="text-yellow-500 mr-1">⭐</span>
        <span className="font-semibold">{college.rating}/5</span>
      </div>

      <div className="mb-3">
        <p className="text-sm font-medium mb-1">Popular Courses:</p>
        <div className="flex flex-wrap gap-1">
          {college.courses.slice(0, 2).map((course, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {course}
            </span>
          ))}
          {college.courses.length > 2 && (
            <span className="text-xs text-gray-500">+{college.courses.length - 2} more</span>
          )}
        </div>
      </div>

      <Link href={`/college/${college.id}`}>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          View Details
        </button>
      </Link>
    </div>
  );
}