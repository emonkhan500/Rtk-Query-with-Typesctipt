"use client";

import Image from "next/image";
import { IProduct } from "../interface/product.interface";
import { useDeleteProductMutation } from "@/redux/fakeApi/fakeApi";
import Swal from "sweetalert2";
import Link from "next/link";

const ProductCard = ({ product }: { product: IProduct }) => {
  const [deleteProduct] = useDeleteProductMutation();

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      const response = await deleteProduct(id).unwrap();
      console.log(response);
    }
  };

  return (
    <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-5 border border-gray-100 dark:border-zinc-800 max-w-sm overflow-hidden">
      {/* Background gradient glow */}
      <div className="absolute inset-0 from-blue-100/20 via-transparent to-purple-200/20 opacity-0 group-hover:opacity-100 transition duration-500 blur-xl"></div>

      {/* Product Image */}
      <div className="relative flex justify-center h-[265px] w-[326px]">
        <Image
          src={product.image}
          alt={product.title}
          width={100}
          height={100}
          className="object-contain rounded-lg transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="mt-5 space-y-2 relative z-10">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">
          {product.title}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
          {product.category}
        </p>

        {/* Price & Rating */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            ${product.price}
          </span>
          <div className="flex items-center gap-1 text-yellow-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 20"
              className="w-5 h-5"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.945a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.444a1 1 0 00-.364 1.118l1.286 3.945c.3.921-.755 1.688-1.54 1.118L10 14.347l-3.947 2.65c-.785.57-1.84-.197-1.54-1.118l1.286-3.945a1 1 0 00-.364-1.118L2.075 9.372c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.945z" />
            </svg>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {product.rating.rate}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Buttons */}
        <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl font-medium transition hover:bg-blue-700 hover:scale-[1.02] active:scale-95">
          Add to Cart
        </button>
        <button
          onClick={() => product.id && handleDelete(product.id)}
          className="mt-4 w-full bg-red-600 text-white py-2 rounded-xl font-medium transition hover:bg-red-700 hover:scale-[1.02] active:scale-95"
        >
          Delete
        </button>
        <Link href={`/update-product/${product.id}`}>
        <button className="mt-4 w-full bg-yellow-400 text-white py-2 rounded-xl font-medium transition hover:bg-red-700 hover:scale-[1.02] active:scale-95">
          Update
        </button></Link>
      </div>
    </div>
  );
};

export default ProductCard;
