import { Link, useParams } from "react-router";
import courses from "../data/course.json";
import {
  ChevronLeft,
  ChevronRight,
  SquareExclamationPoint,
} from "lucide-react";

const CourseDetails = () => {
  const data = courses;

  const { id } = useParams();
  const course = data.find((course) => {
    return course.id === Number(id);
  });

  if (!course) {
    return (
      <main className="min-h-screen bg-[#faf9f6] py-12 px-4">
        <div className="flex flex-col justify-center items-center max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8 space-y-4">
          <h1 className="text-4xl font-bold mt-2 mb-4 text-gray-800">
            Course Not Founded
          </h1>
          <p>The course are looking for is not founded</p>
          <Link
            to="/courses"
            className="inline-block bg-[#8b9aab] hover:bg-[#7a8a9a] text-white px-6 py-3 rounded-xl transition-colors"
          >
            Back to Courses
          </Link>
        </div>
      </main>
    );
  }

  const courseIndex = data.findIndex((course) => course.id === Number(id));
  const prevCourse = data[courseIndex - 1];
  const nextCourse = data[courseIndex + 1];

  console.log(prevCourse);
  console.log(nextCourse);

  const { name, description, category, numberOfLessons, price, isFree } =
    course;

  return (
    <main className="min-h-screen bg-[#faf9f6] py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <span className="text-sm text-gray-500 uppercase tracking-wide">
          {category}
        </span>
        <h1 className="text-4xl font-bold mt-2 mb-4 text-gray-800">{name}</h1>

        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          {description}
        </p>

        <section className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Lessons</p>
            <p className="text-2xl font-bold text-gray-800">
              {numberOfLessons}
            </p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-2xl font-bold text-gray-800">
              {isFree ? "Free" : `$${price}`}
            </p>
          </div>
        </section>

        <Link
          to="/courses"
          className="inline-block bg-[#8b9aab] hover:bg-[#7a8a9a] text-white px-6 py-3 rounded-xl transition-colors"
        >
          Back to Courses
        </Link>

        <nav className="flex justify-between items-center pt-6">
          {prevCourse ? (
            <Link
              to={`/courses/${prevCourse.id}`}
              className="text-sky-400 font-bold flex justify-center items-center"
            >
              <ChevronLeft /> Previous Course
            </Link>
          ) : (
            <span className="flex items-center justify-center gap-2 text-red-500">
              No previous course{" "}
              <SquareExclamationPoint className="text-red-600" />
            </span>
          )}

          {nextCourse ? (
            <Link
              to={`/courses/${nextCourse.id}`}
              className="text-green-400 font-bold flex justify-center items-center"
            >
              Next Course <ChevronRight />
            </Link>
          ) : (
            <span className="flex items-center justify-center gap-2 text-red-500">
              There are no course left{" "}
              <SquareExclamationPoint className="text-red-600" />
            </span>
          )}
        </nav>
      </div>
    </main>
  );
};

export default CourseDetails;
