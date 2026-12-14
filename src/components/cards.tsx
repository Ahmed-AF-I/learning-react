import { useState } from "react";

type CardProps = {
  name: string;
  description?: string;
  numberOfLessons: number;
  price: number;
  isFree: boolean;
  category: string;
};

const Cards = ({
  name,
  description,
  numberOfLessons = 0,
  price = 0,
  category,
  isFree,
}: CardProps) => {
  const lessons =
    numberOfLessons === 0
      ? `This course has no lessons`
      : `Lessons Number: ${numberOfLessons}`;

  const couresPrice = price === 0 ? "Free" : `${price} $`;
  const isSpecialCourse = name === "Spring boot" || name === "MongoDB" || name === "HTML";

  const [isDescription, setDescription] = useState(false);
  console.log(description);

  return (
    <div className="card-style">
      <section className="flex min-h-14 items-center justify-between px-4 py-4">
        <span>
          {isSpecialCourse && (
            <span className="bg-red-500 mt-1.5 px-2 rounded-md text-white">
              special
            </span>
          )}
        </span>
        <span>
          {isFree && (
            <span className="bg-teal-700 mt-1.5 px-2 rounded-md text-white">
              free
            </span>
          )}
        </span>
      </section>

      <section className="h-24 flex flex-col justify-center shrink-0 overflow-hidden">
        <p className="font-bold text-lg py-2 px-6">Coures Name: {name}</p>
        <p className="text-gray-500 text-xs py-2 px-6">{lessons}</p>
      </section>

      <section className="flex justify-between text-xs text-gray-600">
        <p className="font-bold py-2 px-6 flex items-center text-green-500">
          {couresPrice}{" "}
        </p>
        <p className="py-2 px-6 "> category : {category}</p>
      </section>

      <section className="flex-1 flex flex-col items-center rounded-md p-2 space-y-3">
        <div>
          {description && (
            <button
              type="button"
              className="show-hide-button"
              onClick={() => {
                setDescription(!isDescription);
              }}
            >
              {isDescription ? "Hide Description" : "Show Description"}
            </button>
          )}
        </div>
        
        {isDescription && description && (
          <div className="description">
            {description}
          </div>
        )}
        
      </section>
    </div>
  );
};

export default Cards;
