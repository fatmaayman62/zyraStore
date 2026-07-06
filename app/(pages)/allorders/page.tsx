  
import { UserOrders } from "@/interfaces/orders";
import Image from "next/image";

 
async function AllOrders() {
  const response=await fetch('http://localhost:3000/allorders/api/get-allorders');
  const orders:UserOrders=await response.json();



  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">No Orders Yet</h1>
        <p className="text-gray-500 mt-2">
          You have not placed any orders yet.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8">My <span className="text-blue-500">Orders</span></h1>

      {orders?.map((order) => (
        <div
          key={order._id}
          className="border rounded-2xl shadow-md p-6 bg-white"
        >
          {/* Order Header */}
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b pb-4 mb-4">
            <div>
              <p className="font-semibold">
                Order ID: <span className="text-gray-500">{order.id}</span>
              </p>
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="flex gap-3 flex-wrap">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.isPaid
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {order.isPaid ? "Paid" : "Not Paid"}
              </span>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.isDelivered
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {order.isDelivered ? "Delivered" : "Pending Delivery"}
              </span>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-4">
            {order.cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4 border rounded-xl p-3"
              >
                <div className="relative w-20 h-20">
                  <Image
                    src={item?.product.imageCover}
                    alt={item?.product.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold">
                    {item.product.title}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Brand: {item.product.brand.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.count}
                  </p>
                </div>

                <div className="font-semibold text-green-600">
                  ${item.price * item.count}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center mt-6 border-t pt-4">
            <p className="text-sm text-gray-500">
              Payment Method: {order.paymentMethodType}
            </p>

            <p className="text-lg font-bold">
              Total: ${order.totalOrderPrice}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default AllOrders;