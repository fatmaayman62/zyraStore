import ProductItem from "@/components/ProductItem/ProductItem"; 
import { Daum } from "@/interfaces";
async function Products() {
  const response = await fetch("http://localhost:3000/products/api");
  const data:Daum[]=await response.json();
  return (
    <div>
      <h1 className="mb-8">Section <span className="text-blue-500">Products</span></h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.map((item) => (
          <ProductItem key={item?.id} id={item?.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Products;