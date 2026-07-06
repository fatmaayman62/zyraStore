import Link from "next/link";
import Image from "next/image";
import ProductItem from "@/components/ProductItem/ProductItem";
import { Daum } from "@/types";
import { FaUserSecret } from "react-icons/fa";
import { FaTruckFast } from "react-icons/fa6";
import { MdSecurity } from "react-icons/md";

async function Home() {
  const response = await fetch("http://localhost:3000/products/api");
  const data:Daum[]=await response.json();
  

  const features = [
    {
      icon: FaTruckFast,
      title: "Fast Delivery",
      desc: "Get your orders delivered quickly and safely."
    },
    {
      icon: MdSecurity,
      title: "Secure Payment",
      desc: "100% secure payment methods and protection."
    },
    {
      icon: FaUserSecret,
      title: "Best Quality",
      desc: "We offer top quality products at the best prices."
    }
  ];

  return (
    <div className="py-20">
 
    <section className="bg-gray-50">
      <div className="container mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome to <span className="text-blue-500">ZyraStore</span>
          </h1>
          <p className="text-gray-700 mb-6 text-lg md:text-xl">
            Discover the best products at unbeatable prices. Shop electronics, fashion, and more—all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/shop" className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-400 transition">
              Shop Now
            </Link>
            <Link href="/about" className="text-blue-500 px-6 py-3 rounded-lg border border-blue-500 font-semibold hover:bg-blue-50 transition">
              Learn More
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full lg:w-1/2 mb-10 lg:mb-0 hidden sm:flex justify-center">
          <Image
            src="/photo-1607082349566-187342175e2f.jfif" // replace with your image path in /public/images
            alt="ZyraStore hero"
            width={500}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>

      {/* 🛍 Featured Products */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-1.5 sm:gap-0 sm:flex-row justify-between items-center mt-4 mb-10">
          <h2 className="text-2xl md:text-4xl font-bold">
            Featured <span className="text-blue-500">Products</span>
          </h2>

          <Link
            href="/products"
            className="text-blue-500 font-medium hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 py-4">
          {data?.slice(0, 8).map((item) => (
            <ProductItem key={item.id} id={item.id} item={item} />
          ))}
        </div>
      </section>


      {/* ⭐ Why Choose Us */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300 text-center"
              >
                <Icon className="text-4xl text-blue-500 mx-auto mb-4" />

                <h3 className="font-bold text-xl mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600">
                  {item.desc}
                </p>
              </div>
            );
          })}

        </div>
      </section>


      {/* 📩 Newsletter */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto text-center space-y-6 px-6">
          <h2 className="text-4xl font-bold">
            Join Our Newsletter
          </h2>

          <p className="text-gray-500 text-lg">
            Subscribe to get updates about new products and exclusive offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <input
              type="email"
              placeholder="Enter your email"
              className="border px-6 py-4 rounded-xl w-full sm:w-auto flex-1 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-md">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;