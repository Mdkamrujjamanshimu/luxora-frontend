import ProductCard from "@/components/HomePage/ProductCard";

const RelatedProducts = ({ products, currentProductId, currentCategory }) => {
  const sameCategoryProducts = products.filter(
    (item) =>
      item.category === currentCategory &&
      String(item.id) !== String(currentProductId),
  );

  const fallbackProducts = products.filter(
    (item) => String(item.id) !== String(currentProductId),
  );

  const related = sameCategoryProducts.length
    ? sameCategoryProducts
    : fallbackProducts;

  return (
    <section className="mt-10">
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6914]">
            You may also like
          </p>
          <h2 className="heading-font text-2xl font-semibold text-[#1a1510] sm:text-3xl">
            Related Picks
          </h2>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
