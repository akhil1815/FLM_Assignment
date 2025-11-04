import React from "react";

const ErrorMessage = ({ message }) => (
  <div className="flex items-center justify-center h-64 text-red-600 text-lg">
    {message}
  </div>
);

export default ErrorMessage;
