import FilterControls from "@/src/components/FilterControls";
import ProductCard from "@/src/components/ProductCard";

const ProductList = async ({ searchParams }) => {
  //const backendUrl = new URL("https://dummyjson.com/products/");
  const resolvedParams = await searchParams;
  const query = resolvedParams.search || "";

  // 1. Set the base URL and conditionally add /search?q=phone
  const backendUrl = query
    ? new URL("https://dummyjson.com/products/search")
    : new URL("https://dummyjson.com/products/");

  if (query) {
    backendUrl.searchParams.set("q", query); // Produces .../search?q=phone
  }

  const res = await fetch(backendUrl.toString());

  if (!res.ok) {
    throw new Error("Failed to load users"); // caught by app/users/error.tsx
  }

  const { products } = await res.json();

  return (
    <div>
      <FilterControls />
      <div className="flex max-w-250 mx-auto mt-4 flex-wrap  p-5 gap-2">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.thumbnail}
            id={product.id}
            name={product.brand}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
