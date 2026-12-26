import React from "react";

const ProductsLayout = ({ children }) => {
  return (
    <div>
      <h3 className="text-center">productsPage</h3>
      {children}
    </div>
  );
};

export default ProductsLayout;
