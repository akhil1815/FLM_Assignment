import React from "react";

const CompanyCard = ({ company }) => {
  return (
    <div className="bg-white border rounded-lg shadow-sm p-4 hover:shadow-md transition">
      <h2 className="text-lg font-semibold text-blue-600">{company.name}</h2>
      <p className="text-sm text-gray-500">{company.industry}</p>
      <div className="mt-2 text-gray-700">
        <p>
          <strong>Location:</strong> {company.location}
        </p>
        <p>
          <strong>Employees:</strong> {company.employees}
        </p>
      </div>
    </div>
  );
};

export default CompanyCard;
