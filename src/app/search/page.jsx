import React, { Suspense } from "react";
import SearchClient from "./SearchClient";

const SearchPage = () => {
  return (
    <Suspense fallback={<div className="min-h-screen">Loading search...</div>}>
      <SearchClient />
    </Suspense>
  );
};

export default SearchPage;
