import Navbar from "../../components/Navbar";
import { notFound } from "next/navigation";
import { colleges } from "../../lib/data";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CollegeDetailsPage({ params }: Props) {
  const resolvedParams = await params;
  const college = colleges.find((item) => item.id === resolvedParams.id);
  if (!college) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="p-6 bg-gray-100 min-h-screen">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-4">{college.name}</h1>
          <p className="text-gray-700 text-lg mb-4">Location: {college.location}</p>
          <p className="text-gray-600 mb-6">{college.description}</p>

          <div className="flex items-center mb-6">
            <span className="text-yellow-500 text-2xl mr-2">⭐</span>
            <span className="text-2xl font-semibold">{college.rating}/5</span>
            <span className="text-gray-500 ml-2">(Student Rating)</span>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Available Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {college.courses.map((course, index) => (
                <div key={index} className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <span className="font-medium text-blue-900">{course}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 text-lg font-semibold">
              Apply Now
            </button>
          </div>
      </div>
      </main>
    </>
  );
}
