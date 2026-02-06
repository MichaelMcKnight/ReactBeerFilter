import { getStarFill } from "@/lib/utils";
import { Star } from "lucide-react";

const RatingStars = ({ rating }: { rating: number }) => {
  const stars = getStarFill(rating);
  return (
    <div className="flex items-center gap-0.5">
      {stars.map((state, i) => (
        <span key={i} className="relative inline-block">
          {/* base star */}
          <Star className="h-4 w-4 text-yellow-400" />

          {state !== "empty" && (
            <span
              className={`absolute inset-0 overflow-hidden ${
                state === "half" ? "w-1/2" : "w-full"
              }`}
            >
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            </span>
          )}
        </span>
      ))}
    </div>
  );
};

export default RatingStars;
