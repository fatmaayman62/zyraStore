import ImageUI from "@/components/Image/Image";
import { Spinner } from "@/components/ui/spinner";
import { BrandsPage } from "@/interfaces/brandsPage";

async function Brands() {
  const response = await fetch("http://localhost:3000/brands/api/get-brands");
  const data: BrandsPage = await response.json();

  return data?.data?.length == 0 ? (
    <div className="min-h-screen flex items-center justify-center gap-1">
      <Spinner />
      <span>Loading...</span>
    </div>
  ) : (
    <div>
      <h1 className="mb-4">
        Section <span className="text-blue-500">Brands</span>
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.data?.map((item) => (
          <div key={item._id}>
            <figure className="h-40 w-full border border-gray-200 shadow hover:shadow-xl hover:-translate-y-0.5 rounded-2xl">
              <ImageUI item={item} itemName={"brand"} />
            </figure>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Brands;
