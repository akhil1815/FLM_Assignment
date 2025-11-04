import React, { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import CompanyCard from "../components/CompanyCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import companyData from "../data/companies.json";

const Home = () => {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      try {
        setCompanies(companyData);
        setFiltered(companyData);
        setLoading(false);
      } catch (err) {
        setError("Failed to load company data");
        setLoading(false);
      }
    }, 1000);
  }, []);

  useEffect(() => {
    let results = companies;

    if (search) {
      results = results.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location !== "All") {
      results = results.filter((item) => item.location === location);
    }

    if (industry !== "All") {
      results = results.filter((item) => item.industry === industry);
    }

    setFiltered(results);
  }, [search, location, industry, companies]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="p-6">
      <FilterBar
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        companies={companies}
      />

      {filtered.length === 0 ? (
        <p className="text-center mt-10 text-gray-500">No companies found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {filtered.map((item) => (
            <CompanyCard key={item.id} company={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
