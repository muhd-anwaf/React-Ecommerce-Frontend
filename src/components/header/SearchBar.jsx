import { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router";

const categories = [
  "All Departments",
  "Electronics",
  "Fashion",
  "Books",
  "Home",
];

function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedQuery = searchQuery.trim();

    if (!trimmedQuery) {
      return;
    }

    const params = new URLSearchParams({
      query: trimmedQuery,
      category,
    });

    navigate(`/products/search?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      className="flex min-w-0 flex-1 overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-orange-400"
    >
      <label htmlFor="search-category" className="sr-only">
        Search category
      </label>

      <select
        id="search-category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        className="field-sizing-content border-r border-slate-300 bg-slate-100 px-2 text-[10px] text-slate-700 outline-none"
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>

      <input
        id="product-search"
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search products"
        autoComplete="off"
        className="min-w-0 flex-1 px-4 py-1.5 text-[10px] text-slate-900 outline-none"
      />

      <button
        type="submit"
        aria-label="Search products"
        className="flex items-center justify-center bg-orange-400 px-4 text-slate-900 hover:bg-orange-500"
      >
        <Search size={14} aria-hidden="true" />
      </button>
    </form>
  );
}

export default SearchBar;