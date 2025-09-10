"use client";
import Link from "next/link";
import { X } from "lucide-react";

function SearchFormReset({ query }: { query: string }) {
  const handleReset = () => {
    const inputData = document.querySelector(".search-form") as HTMLFormElement;
    if (inputData) {
      inputData.reset();
    }
  };
  return (
    <div>
      {query && (
        <button type="reset" className="search-btn" onClick={handleReset}>
          <Link href="/">
            {" "}
            <X className="size-5" />
          </Link>
        </button>
      )}
    </div>
  );
}

export default SearchFormReset;
