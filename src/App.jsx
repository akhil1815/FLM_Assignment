import React from "react";
import Home from "./pages/Home";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-blue-600 text-white p-4 text-center text-xl font-semibold shadow-md">
        Companies Directory
      </header>
      <Home />
    </div>
  );
};

export default App;
