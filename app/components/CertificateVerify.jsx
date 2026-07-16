"use client";

import { useState } from "react";

import { certificates } from "../data/certificates";

import { FiSearch, FiDownload } from "react-icons/fi";

export default function CertificateVerify() {

  const [search, setSearch] = useState("");

  const [result, setResult] = useState(null);

  const [searched, setSearched] = useState(false);

  // SEARCH FUNCTION
  const handleSearch = () => {

    setSearched(true);
  // empty input check
  if (!search.trim()) {
    setResult(null);
    return;
  }

  const found = certificates.find(
    (item) =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.course.toLowerCase().includes(search.toLowerCase())
  );

  setResult(found || null);
};

  // PDF OPEN
  const handleDownload = () => {
     if (!result) return;

    window.open(result.certificate, "_blank");
  };

  return (

    <section className="bg-[#f7f9fc] py-24 min-h-screen overflow-hidden mt-10">

      <div className="max-w-5xl mx-auto px-6">

        {/* TOP */}
        <div className="text-center mb-10">

          <img
            src="/assets/img/logo.svg"
            className="w-30 mx-auto mb-5"
          />

          <h1 className="md:text-5xl text-2xl font-bold text-[#1d1734] mb-4">
            Certificate
          </h1>

          <p className="text-gray-500 md:text-lg text-sm">
            Enter your Certificate ID or Name to verify and view your certificate
          </p>

        </div>

        {/* SEARCH BAR */}
       <div className="animated-border p-[3px] rounded-full mb-20 w-full md:w-3/4 lg:w-1/2 mx-auto">

  <div className="flex items-center bg-white rounded-full shadow-xl">

    {/* ICON */}
    <div className="px-6 text-2xl text-blue-600">
      <FiSearch />
    </div>

    {/* INPUT */}
    <input
      type="text"
      placeholder="Enter Certificate ID / Name / Course"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="flex-1 py-3 outline-none md:text-lg text-sm text-gray-500"
    />

    {/* BUTTON */}
    <button
      onClick={handleSearch}
      className="bg-blue-600 hover:bg-blue-700 text-white px-3 md:px-5 py-3 text-sm font-semibold transition rounded-full me-1"
    >
       <span className="hidden md:block"> Search</span>
       <span className="md:hidden"><FiSearch /></span>
    </button>

  </div>

</div>

        {/* RESULT CARD */}
        {result && (

          <div className="bg-white rounded-3xl shadow-xl p-10">

            <div className="grid md:grid-cols-[220px_1fr] gap-10 items-center">

              {/* IMAGE */}
              <div>

                <img
                  src={result.image}

                  className="md:w-52 md:h-52 object-cover rounded-2xl border"
                />

              </div>

              {/* DETAILS */}
              <div>

                <div className="space-y-5">

                  <div className="grid grid-cols-2 border-b pb-3">

                    <p className="text-gray-500 md:text-xl text-sm">
                      Name
                    </p>

                    <h3 className="font-semibold md:text-xl text-sm text-gray-800">
                      {result.name}
                    </h3>

                  </div>

                  <div className="grid grid-cols-2 border-b pb-3">

                    <p className="text-gray-500 md:text-xl text-sm">
                      Course
                    </p>

                    <h3 className="font-semibold md:text-xl text-sm text-gray-800">
                      {result.course}
                    </h3>

                  </div>

                  <div className="grid grid-cols-2 border-b pb-3">

                    <p className="text-gray-500 md:text-xl text-sm">
                      Duration
                    </p>

                    <h3 className="font-semibold md:text-xl text-sm text-gray-800">
                      {result.duration}
                    </h3>

                  </div>

                  <div className="grid grid-cols-2 border-b pb-3">

                    <p className="text-gray-500 md:text-xl text-sm">
                      Completion Date
                    </p>

                    <h3 className="font-semibold md:text-xl text-sm text-gray-800">
                      {result.date}
                    </h3>

                  </div>

                  <div className="grid grid-cols-2 border-b pb-3">

                    <p className="text-gray-500 md:text-xl text-sm">
                      Certificate ID
                    </p>

                    <h3 className="font-semibold md:text-xl text-sm text-gray-800">
                      {result.id}
                    </h3>

                  </div>

                </div>

                {/* DOWNLOAD BUTTON */}
                <button
                  onClick={handleDownload}

                  className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 mx-auto py-4 rounded-full md:text-lg text-sm font-semibold flex items-center gap-3 transition"
                >

                  <FiDownload />

                  Download Certificate

                </button>

              </div>

            </div>

          </div>


        )}
        {/* NO RESULT */}
{searched && !result && (
  <p className="text-center text-red-500 text-xl mt-10">
    No certificate found
  </p>
)}

      </div>

    </section>
  );
}