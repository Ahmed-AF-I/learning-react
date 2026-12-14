import Cards from "./cards";
import coursesData from "../data/course.json";
import Stats from "./courseStatus";
import Counter from "./Counter";
import NamePreview from "./NamePreview";
import { useState } from "react";
import FilterBar from "./layout/filteration";

type FilterType = "all" | "free" | "paid";

const Home = () => {
  const filteredCourses = coursesData;

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const allFilter = filteredCourses.filter((course) => {
    if (!course.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (typeFilter === "free" && course.price !== 0) return false;
    if (typeFilter === "paid" && course.price === 0) return false;
    return true;
  });

  return (
    <>
      <div className="w-[90%] flex justify-center mx-auto">
        <Stats courses={allFilter} />
      </div>
      
      <FilterBar
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={(value) => setTypeFilter(value as FilterType)}
      />

      <div className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allFilter.map((course) => (
            <Cards
              key={course.id}
              name={course.name}
              category={course.category}
              numberOfLessons={course.numberOfLessons}
              price={course.price}
              isFree={course.isFree}
              description={course.description}
            ></Cards>
          ))}
        </div>
      </div>

      <div className="flex justify-center ">
        <Counter />
      </div>
      <div className="flex justify-center ">
        <NamePreview />
      </div>
    </>
  );
};

export default Home;
