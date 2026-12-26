import React, { Suspense } from "react";
import ProductList from "./ProductList";

const productsPage = async ({ searchParams }) => {
  return (
    <div>
      <Suspense fallback={<p>loading...</p>}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default productsPage;
