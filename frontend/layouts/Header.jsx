import React from "react";
import { Outlet, Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-bold">
            🏥 Hospital Admin
          </h1>

          <nav className="flex gap-6 text-lg">

            <Link
              to="/doctor"
              className="hover:bg-blue-700 px-4 py-2 rounded-lg duration-200"
            >
              Bác sĩ
            </Link>

            <Link
              to="/patien"
              className="hover:bg-blue-700 px-4 py-2 rounded-lg duration-200"
            >
              Bệnh nhân
            </Link>

          </nav>

        </div>
      </header>

      {/* Nội dung */}
      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>

    </div>
  );
};

export default Header;