import { useEffect } from "react";

type Course = {
  id: number;
  name: string;
  numberOfLessons: number;
  price: number;
  category: string;
  isFree: boolean;
};

type StatsProps = {
  courses: Course[];
};

const CourseStatus = ({ courses }: StatsProps) => {
  const totalCourses = courses.length;
  const freeCourses = courses.filter((course) => course.isFree ?? true).length;
  const isSpecial = courses.filter(
    (course) => course.name === "Spring boot" || course.name === "MongoDB" || course.name === "HTML",
  );
  const isPaid = courses.filter((course) => {
    if (course.price > 0) {
      return course;
    }
  });

  const paidCourse = isPaid.length;
  const specialCourses = isSpecial.length;

  useEffect(() => {
    document.title = `Total(${totalCourses})`
  },[totalCourses])
  
  return (
    <>
      <main className="course-status flex justify-evenly pt-2 mt-2 gap-x-10">
        <section className="status-box-style">
          <span className="text-2xl text-cyan-600">{totalCourses}</span>
          <span className="text-xs">Total Course</span>
        </section>
        <section className="status-box-style">
          <span className="text-2xl text-cyan-600">{freeCourses}</span>
          <span className="text-xs">Free Courses</span>
        </section>
        <section className="status-box-style">
          <span className="text-2xl text-cyan-600">{specialCourses}</span>
          <span className="text-xs">Special Courses</span>
        </section>
        <section className="status-box-style">
          <span className="text-2xl text-cyan-600">{paidCourse}</span>
          <span className="text-xs">Paid Courses</span>
        </section>
      </main>
    </>
  );
};

export default CourseStatus;
