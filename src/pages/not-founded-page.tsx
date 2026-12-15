import { FaceSlightlyFrowning } from "lucide-react";
import { Link } from "react-router";

const NotFounded = () => {
  return (
    <main className="h-screen flex flex-col items-center justify-center bg-[#faf9f6] px-4">
      <section className="text-center space-y-8">
        <h1 className="text-9xl font-bold bg-linear-to-r from-[#a8b5a2] to-[#8b9aab] bg-clip-text text-transparent">
          404
        </h1>

        <p className="flex justify-center items-center gap-2 text-2xl text-[#6b7280] font-medium">Page you are loocking for is Not Found <FaceSlightlyFrowning size={50} className="text-gray-500" /></p>
        

        <Link
          to="/"
          className="inline-block bg-[#8b9aab] hover:bg-[#7a8a9a] text-white px-8 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg">
          Back to Home
        </Link>
      </section>
    </main>
  );
};

export default NotFounded;
