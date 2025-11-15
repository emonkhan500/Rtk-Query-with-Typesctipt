import { IProduct } from "@/app/interface/product.interface";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const fakeApi = createApi({
  reducerPath: "fakeApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://fakestoreapi.com" }),
  endpoints: (builder) => ({
    // Get all products
    getAllProducts: builder.query<IProduct[], void>({
      query: () => "/products",
    }),

    // Get product by ID
    getProductById: builder.query<IProduct, number>({
      query: (id) => `/products/${id}`,
    }),

    // Create product
    createProduct: builder.mutation<IProduct, IProduct>({
      query: (newProduct) => ({
        url: "/products",
        method: "POST",
        body: newProduct,
      }),
    }),

    // Update product
    updateProduct: builder.mutation({
      query: ({ id, product }) => ({
        url: `/products/${id}`,
        method: "PATCH",
        body: product,
      }),
    }),

    // Delete product
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

// Export the auto-generated hooks
export const {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = fakeApi;
