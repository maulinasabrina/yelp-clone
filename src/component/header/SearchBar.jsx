import { profile } from "../../data/profile_data";

export default function SearchBar() {
  return (
    <div className="w-full bg-linear-to-b rounded-t-xl from-red-500 to-red-700">
      <div className="max-w-6xl mx-auto flex items-center gap-6 px-6 py-4">

        {/* Logo */}
        <div className="text-white text-4xl font-extrabold tracking-tight">
          {profile.name}
        </div>

        {/* Search Container */}
        <form className="flex items-stretch bg-white border border-gray-300 rounded-md shadow-md overflow-hidden flex-1">

          {/* Search For */}
          <div className="flex flex-col px-4 py-2 border-r items-start border-gray-200 flex-1">
            <label className="text-xs text-gray-500 font-semibold">
              Search for any topics <span>e.g. taco, cheap dinner, Max's</span>
            </label>
            <input
              type="text"
              placeholder=""
              className="outline-black/25 outline-1 rounded-xs text-base font-medium w-full"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              bg-linear-to-b 
              from-red-600 
              to-red-800 
              text-white 
              font-bold 
              px-8 
              text-lg
              border-l 
              border-red-900
              hover:from-red-700 
              hover:to-red-900 
              active:scale-95 
              transition
            "
          >
            Search
          </button>

        </form>
      </div>
    </div>
  );
}
