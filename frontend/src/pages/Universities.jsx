import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import Hero from "../components/HeroSection";
import Sidebar from "../components/Sidebar";
import UniversityCard from "../components/UniversityCard";

import heroImage from "../assets/hero-universities.jpg";

import universitiesData from "../data/universities";

const ITEMS_PER_PAGE = 9;
const normalize = (str) => str.toLowerCase().replace(/\s+/g, "_");

export default function Universities() {
  const [searchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);

  const country = searchParams.get("country");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  const hasFilters = country || category || search;

  const allUniversities = useMemo(() => {
    return Object.values(universitiesData).flatMap((region) =>
      Object.entries(region).flatMap(([countryName, list]) =>
        list.map((uni, idx) => ({
          id: `${countryName}-${idx}`,
          ...uni,
          country: countryName,
          image: uni.image || "/placeholder-university.jpg",
        })),
      ),
    );
  }, []);

  const shuffledUniversities = useMemo(() => {
    if (hasFilters) return allUniversities;
    return [...allUniversities].sort(() => Math.random() - 0.5);
  }, [allUniversities, hasFilters]);

  const filteredUniversities = useMemo(() => {
    return shuffledUniversities.filter((u) => {
      const matchCountry = !country || u.country === country;
      const matchCategory =
        !category || u.categories?.some((c) => normalize(c) === category);
      const matchSearch =
        !search || u.name.toLowerCase().includes(search.toLowerCase());

      return matchCountry && matchCategory && matchSearch;
    });
  }, [shuffledUniversities, country, category, search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [country, category, search]);

  // PAGINATION LOGIC
  const totalPages = Math.ceil(filteredUniversities.length / ITEMS_PER_PAGE);

  const paginatedUniversities = filteredUniversities.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="bg-[#f5f5f9] min-h-screen">
      <Hero
        title={country ? `${country} Universities` : "Our Universities"}
        subtitle="Find the best universities worldwide"
        breadcrumbs={[{ name: "Home", link: "/" }, { name: "Universities" }]}
        bgImage={heroImage}
        overlay="bg-indigo-900/70"
      />

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-4 gap-10">
        <Sidebar />

        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold mb-8">
            {filteredUniversities.length} Results Found
          </h2>

          {paginatedUniversities.length === 0 ? (
            <div className="bg-white p-16 text-center rounded-xl shadow">
              No universities found
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedUniversities.map((uni) => (
                  <UniversityCard key={uni.id} university={uni} />
                ))}
              </div>

              {/* 🔥 REAL PAGINATION */}
              <div className="flex justify-center mt-12 gap-2 flex-wrap items-center">
                {/* PREV */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-lg border bg-white disabled:opacity-50"
                >
                  Prev
                </button>

                {(() => {
                  const pages = [];

                  const addPage = (p) => {
                    pages.push(
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`px-4 py-2 rounded-lg border ${
                          currentPage === p
                            ? "bg-indigo-600 text-white"
                            : "bg-white hover:bg-gray-100"
                        }`}
                      >
                        {p}
                      </button>,
                    );
                  };

                  const addDots = (key) => {
                    pages.push(
                      <span key={key} className="px-2 text-gray-400">
                        ...
                      </span>,
                    );
                  };

                  const range = 1;

                  // FIRST
                  addPage(1);

                  // LEFT DOTS
                  if (currentPage > 3) {
                    addDots("left");
                  }

                  // MIDDLE
                  for (
                    let i = Math.max(2, currentPage - range);
                    i <= Math.min(totalPages - 1, currentPage + range);
                    i++
                  ) {
                    addPage(i);
                  }

                  // RIGHT DOTS
                  if (currentPage < totalPages - 2) {
                    addDots("right");
                  }

                  // LAST
                  if (totalPages > 1) {
                    addPage(totalPages);
                  }

                  return pages;
                })()}

                {/* NEXT */}
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(p + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-lg border bg-white disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
