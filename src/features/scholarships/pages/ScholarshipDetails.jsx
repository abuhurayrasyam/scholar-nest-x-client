import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { FaStar } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Loading from "../../../components/Loading";
import ScholarshipDetailsCard from "../components/ScholarshipDetailsCard";
import useDocumentTitle from "../../../hooks/useDocumentTitle";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useEffect } from "react";

const ScholarshipDetails = () => {
  useDocumentTitle("ScholarNestX | Scholarship Details");
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();

  const { data, isLoading} = useQuery({
    queryKey: ["scholarship-details", id],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/scholarship/${id}`
      );
      return res.data;
    },
  });

  useEffect(() => {
      window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <Loading></Loading>;

  const { scholarship, reviews } = data;

  return (
    <div className="container mx-auto px-4 py-10">
      <ScholarshipDetailsCard scholarship={scholarship} />

      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Student Reviews</h3>
        {reviews?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-neutral">
            <FaStar className="text-4xl text-yellow-400 mb-2 animate-bounce" />
            <p className="text-lg font-medium">No reviews yet</p>
            <p className="text-sm text-gray-500">Be the first to share your experience!</p>
        </div>
        ) : (
        <div className="relative">
            <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{
                el: ".custom-swiper-pagination",
                clickable: true,
                }}
                autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                }}
                loop={reviews.length > 2}
                spaceBetween={20}
                breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
                }}
                className="pb-8"
            >
                {reviews.map((review) => (
                <SwiperSlide key={review._id}>
                    <div className="bg-white rounded-xl shadow-md p-6 h-full">
                    <div className="flex items-center gap-3 mb-4">
                        <img
                        src={review.userImage || "/default-avatar.png"}
                        alt={review.userName}
                        className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                        <h4 className="font-semibold">{review.userName}</h4>
                        <p className="text-xs text-gray-500">{new Date(review.reviewDate).toLocaleString('en-US', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}</p>
                        </div>
                    </div>
                    <div className="flex items-center mb-2 text-yellow-500">
                        {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} />
                        ))}
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                    </div>
                </SwiperSlide>
                ))}
            </Swiper>
            <div className="custom-swiper-pagination flex justify-center mt-6"></div>
        </div>
        )}
      </div>
    </div>
  );
};

export default ScholarshipDetails;