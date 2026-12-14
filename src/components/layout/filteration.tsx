import type { ChangeEvent } from "react";

interface FilterBarProps {
  search: string;
  setSearch: (value: string) => void;
  typeFilter: string;
  setTypeFilter: (value: string) => void;
}

const FilterBar = ({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
}: FilterBarProps) => {
  return (
    <>
      <main className="filter-container">
        <div className="search-container">
          <label htmlFor="search" className="search-box">
            Search for a course
          </label>
          <input
            className="search-bar pr-150 mr-5"
            type="text"
            id="search"
            placeholder="Enter Courses Title"
            value={search}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <div className="search-button-style">
          <select
            value={typeFilter}
            onChange={(event: ChangeEvent<HTMLSelectElement>) =>
              setTypeFilter(event.target.value)
            }
          >
            <option value="all">All courses</option>
            <option value="free">Free courses</option>
            <option value="paid">Paid courses</option>
          </select>
        </div>
        <div className="search-button-style hover:bg-blue-400 hover:text-amber-50">
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setTypeFilter("all");
            }}
            disabled={search === "" && typeFilter === "all"}
          >
            Reset
          </button>
        </div>
      </main>
    </>
  );
};

export default FilterBar;
