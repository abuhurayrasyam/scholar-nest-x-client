import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import ScholarshipCard from "../components/ScholarshipCard";
import Loading from "../../../components/Loading";
import Pagination from "../components/Pagination";
import useDocumentTitle from "../../../hooks/useDocumentTitle";

const AllScholarships = () => {
  useDocumentTitle("ScholarNestX | All Scholarships");
  const [searchTerm, setSearchTerm] = useState("");
  const [queryTerm, setQueryTerm] = useState("");
  const [page, setPage] = useState(1);
  const limit = 8;

  const handleSearch = () => {
    setPage(1);
    setQueryTerm(searchTerm.trim());
  };

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setQueryTerm("");
    }

    window.scrollTo(0, 0);
  }, [searchTerm]);

  const { data = {}, isLoading } = useQuery({
    queryKey: ["all-scholarships", queryTerm, page],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/scholarships`,
        {
          params: { search: queryTerm, page, limit },
        }
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  const { scholarships = [], totalPages = 1 } = data;

  return (
    <div className="container mx-auto w-11/12 py-10">
      <div className="mb-8 flex items-center gap-3 w-11/12 mx-auto">
        <input
          type="text"
          placeholder="Search by Scholarship, University, or Degree"
          className="input input-bordered w-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch} className="btn btn-primary">
          <FaSearch />
        </button>
      </div>

      {isLoading ? (
        <Loading></Loading>
      ) : scholarships.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 w-11/12 mx-auto">
            {scholarships.map((scholarship) => (
              <ScholarshipCard key={scholarship._id} scholarship={scholarship} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <div className="text-center mt-16 text-neutral space-y-4">
          <div className="text-6xl">🔍</div>
          <h2 className="text-2xl font-semibold">No Scholarships Found</h2>
          <p className="text-base text-gray-400">
            We couldn't find any scholarships matching your search. <br />Try adjusting your keywords and search again.
          </p>
        </div>
      )}
    </div>
  );
};

export default AllScholarships;