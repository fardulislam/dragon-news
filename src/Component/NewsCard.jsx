import { CiShare2 } from "react-icons/ci";
import { FaStar, FaRegStar, FaRegBookmark, FaRegEye } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    rating,
    total_view,
    thumbnail_url,
    
  } = news;

  const renderStars = () => {
  const filledStars = rating?.number || 0;
  const totalStars = 5;

  // এভাবে করলে 4.0 → 4, 4.5 → 4.5, 3.0 → 3
  const cleanNumber = Number(filledStars.toFixed(1));

  return (
    <div className="flex items-center  gap-1">
      {[...Array(totalStars)].map((_, i) =>
        i < Math.floor(filledStars) ? (
          <FaStar key={i} className="text-yellow-500" />
        ) : (
          <FaRegStar key={i} className="text-yellow-500" />
        )
      )}

      {/* ⭐ Only clean number (no 0) */}
      <span className="ml-1 pt-1 text-sm text-gray-700 font-medium">
        {cleanNumber}
      </span>
    </div>
  );
};


  return (
    <div className="card bg-base-100 shadow rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-base-200">
        <img
          src={author?.img}
          alt={author?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="font-semibold">{author?.name}</h2>
          <p className="text-xs text-gray-500">
            {new Date(news.author.published_date).toLocaleDateString()}
          </p>
        </div>

        <button className="ml-auto text-gray-500 hover:text-gray-700 flex gap-3">
            <FaRegBookmark size={22} />
          <CiShare2 size={22} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 ">
        <h3 className="text-lg font-bold hover:underline">{title}</h3>

     {/* Thumbnail */}

        <figure className="my-4">
        <img  src={thumbnail_url} alt={title} className="w-full object-cover rounded-lg" />
      </figure>

       <div className=" border-b ">
         <p className="text-sm text-accent line-clamp-3">
          {news.details}
        </p>
         <button className="text-blue-600 mt-1  hover:underline mb-4">Read More</button>
       </div>

       

        {/* ⭐ Rating & Views */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-1">{renderStars()}</div>

          <div className="flex items-center gap-1 text-gray-500">
            <span className="material-icons"><FaRegEye /></span>
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
