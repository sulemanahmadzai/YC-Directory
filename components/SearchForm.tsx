import Form from "next/form";
import SearchFormReset from "./SearchFormReset";
import { Search } from "lucide-react";
function SearchForm({ query }: { query: string }) {
  return (
    <>
      <Form action="/" scroll={false} className="search-form">
        <input
          name="query"
          className="search-input"
          placeholder="Search for startups"
          defaultValue={query}
        />
        <div className="flex gap-2">
          <SearchFormReset query={query} />
          <button type="submit" className="search-btn text-white">
            <Search />
          </button>
        </div>
      </Form>
    </>
  );
}

export default SearchForm;
