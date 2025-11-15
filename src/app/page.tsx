'use client'
import { useGetAllProductsQuery } from "@/redux/fakeApi/fakeApi";
import ProductCard from "./components/Productcard";
import Link from "next/link";
export default function Home() {
  const{data ,isLoading}= useGetAllProductsQuery(undefined)
  console.log(data);
  if(isLoading){
    return    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
    <div className="flex flex-col items-center space-y-4">
      {/* Tailwind Spinner */}
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
      <p className="text-gray-700 dark:text-gray-300 font-medium">Loading products...</p>
    </div>
  </div>}
  return (
    <div className=" min-h-screen mt-10">
      <div className="mx-auto text-center text-white text-4xl bg-blue-600 px-3 py-2 w-96 rounded-lg ">
        <Link href='/add-product '>Add products Here</Link>
      </div>
     <div className="pt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
{
  data?.map((product) => (
    <ProductCard key={product.id} product ={product} />
  ))
}
     </div>
    </div>
  );
}
