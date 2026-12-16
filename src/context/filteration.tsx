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
    <main className="filter-container flex flex-wrap items-center gap-3">
      <div className="search-container flex min-w-0 flex-1 items-center gap-2">
        <label htmlFor="search" className="search-box shrink-0">
          Search for a course
        </label>
        <input
          className="search-bar w-full min-w-0 flex-1"
          type="text"
          id="search"
          placeholder="Enter Courses Title"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setSearch(event.target.value)
          }
        />
      </div>

      <section className="flex shrink-0 gap-2">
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
      </section>
    </main>
  );
};

export default FilterBar;