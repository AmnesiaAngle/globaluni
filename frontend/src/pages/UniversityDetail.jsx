import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import UniversityHero from "../components/university/UniversityHero";
import UniversityInfo from "../components/university/UniversityInfo";
import LoadingSkeleton from "../components/university/LoadingSkeleton";
import ErrorState from "../components/university/ErrorState";

export default function UniversityDetail() {
  const { name } = useParams();
  const universityName = decodeURIComponent(name);
  const location = useLocation();
  const uni = location.state?.university;
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWikiData = async () => {
      try {
        setLoading(true);
        setError(false);

        const title = universityName.replace(/\s+/g, "_");
        const url = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts|extlinks&explaintext=true&titles=${encodeURIComponent(title)}&format=json&origin=*`;

        const res = await fetch(url);
        const data = await res.json();

        const page = data.query.pages[Object.keys(data.query.pages)[0]];
        if (!page || page.missing) throw new Error("Not found");

        setDescription(page.extract || "");
        const site =
          page.extlinks?.find((l) => l["*"].startsWith("http"))?.["*"] || null;
        setWebsite(site);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWikiData();
  }, [universityName]);

  return (
    <div className="bg-white min-h-screen text-gray-800">
      <UniversityHero name={universityName} />

      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <img
            src={uni?.image}
            className="w-full h-[350px] object-cover rounded-xl"
          />

          <h1 className="text-2xl font-bold">
            {universityName} Technologies Practice
          </h1>

          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <ErrorState />
          ) : (
            <UniversityInfo description={description} website={website} />
          )}

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Programs</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {uni?.categories?.map((prog, i) => (
                <div
                  key={i}
                  className="border rounded-xl p-4 hover:shadow-md transition"
                >
                  <h3 className="font-semibold">{prog}</h3>
                  <p className="text-sm text-gray-500">
                    Explore this program at {uni?.name || "this university"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border rounded-xl p-6 shadow-sm">
            <p className="text-gray-400 line-through text-sm">$180</p>
            <p className="text-2xl font-bold text-gray-900">$120</p>

            <button className="mt-4 w-full bg-yellow-400 text-black py-2 rounded-full font-semibold hover:bg-yellow-500 transition">
              APPLY NOW
            </button>

            <div className="flex items-center gap-3 mt-6">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold">Admissions Office</p>
                <p className="text-xs text-gray-500">University Staff</p>
              </div>
            </div>
          </div>

          <div className="border rounded-xl p-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Programs</span>
              <span>120</span>
            </div>
            <div className="flex justify-between">
              <span>Students</span>
              <span>25k</span>
            </div>
            <div className="flex justify-between">
              <span>Ranking</span>
              <span>#500</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
