import React from "react";

const FilterBar = ({
  search,
  setSearch,
  location,
  setLocation,
  industry,
  setIndustry,
  companies,
}) => {
  const uniqueLocations = ["All", ...new Set(companies.map((c) => c.location))];
  const uniqueIndustries = ["All", ...new Set(companies.map((c) => c.industry))];

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-lg shadow">
      <input
        type="text"
        placeholder="Search by company name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-md p-2 w-full md:w-1/3"
      />

      <div className="flex gap-4">
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        >
          {uniqueLocations.map((loc, index) => (
            <option key={index} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        >
          {uniqueIndustries.map((ind, index) => (
            <option key={index} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
