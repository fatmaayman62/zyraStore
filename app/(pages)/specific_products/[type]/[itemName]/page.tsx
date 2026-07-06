import ProductItem from "@/components/ProductItem/ProductItem"; 
import { Daum } from "@/interfaces";
async function Specific_Products({ params }: { params: { type: string; itemName: string } }) {
  const { type, itemName } =await params;

    const response = await fetch("http://localhost:3000/products/api");
  const data:Daum[]=await response.json();
  
  const arr = data?.filter((item) =>
    type === "brand"
      ? item?.brand?.name === itemName
      : item?.category?._id === itemName
  );

  return (
    <>


      {/* Title */}
      <div className="mb-10">
        <h1>
          Specific <span className="text-blue-500 capitalize">{type}</span> Products
        </h1>
        <p className="text-gray-500 mt-2">
          Showing results for: <span className="font-semibold">{itemName}</span>
        </p>
      </div>
      {/* Empty State */}
      {arr?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border rounded-2xl bg-gray-50">
          <h2 className="text-xl font-semibold mb-2">No Products Found</h2>
          <p className="text-gray-500">There are no products available for this {type}.</p>
        </div>
      ) : (
        /* Products Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {arr?.map((item) => (
            <ProductItem key={item?.id} id={item?.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}

export default Specific_Products;