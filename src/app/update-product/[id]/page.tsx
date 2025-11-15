"use client";

import { useParams } from "next/navigation";
import {
  useGetProductByIdQuery,
  useUpdateProductMutation,
} from "@/redux/fakeApi/fakeApi";
import { IProduct } from "@/app/interface/product.interface";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const UpdateProduct = () => {
  const params = useParams();
  const { data, isLoading } = useGetProductByIdQuery(Number(params.id));
  const [updateProduct] = useUpdateProductMutation();

  const initialValues = {
    title: data?.title || "",
    price: data?.price || "",
    category: data?.category || "",
    image: data?.image || "",
    rate: data?.rating?.rate || "",
    count: data?.rating?.count || "",
    description: data?.description || "",
  };

  // Yup Validation Schema
  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    price: Yup.number().required("Price is required").positive(),
    category: Yup.string().required("Category is required"),
    image: Yup.string().url("Invalid URL").required("Image URL is required"),
    rate: Yup.number().required("Rate required").min(0).max(5),
    count: Yup.number().required("Count required").min(0),
    description: Yup.string().required("Description required"),
  });

  // Handle Submit Function
  const handleSubmit = async (values: typeof initialValues) => {
    const updatedProduct: IProduct = {
      title: values.title,
      price: Number(values.price),
      description: values.description,
      category: values.category,
      image: values.image,
      rating: {
        rate: Number(values.rate),
        count: Number(values.count),
      },
    };

    try {
      const res = await updateProduct({
        id: Number(params.id),
        product: updatedProduct,
      }).unwrap();
      console.log("Updated product:", res);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  if (isLoading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
          <p className="text-gray-700 dark:text-gray-300 font-medium">
            Loading...
          </p>
        </div>
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-xl rounded-xl mt-10 border border-gray-100">
      <h2 className="text-3xl font-semibold mb-8 text-center tracking-tight">
        Update Product
      </h2>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ dirty }) => (
          <Form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Field
                  name="title"
                  type="text"
                  placeholder="Product Title"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="title"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <Field
                  name="price"
                  type="number"
                  placeholder="Price"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="price"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <Field
                  name="category"
                  type="text"
                  placeholder="Category"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="category"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <Field
                  name="image"
                  type="text"
                  placeholder="Image URL"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="image"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <Field
                  name="rate"
                  type="number"
                  placeholder="Rating (Rate)"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="rate"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <Field
                  name="count"
                  type="number"
                  placeholder="Rating Count"
                  className="input input-bordered w-full h-10 border px-2 rounded"
                />
                <ErrorMessage
                  name="count"
                  component="p"
                  className="text-red-500 text-sm"
                />
              </div>
            </div>

            <div>
              <Field
                name="description"
                as="textarea"
                placeholder="Description"
                className="textarea textarea-bordered w-full h-44 border px-2 rounded"
              />
              <ErrorMessage
                name="description"
                component="p"
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={!dirty}
              className="btn w-full rounded-xl text-lg py-2 
             bg-amber-200 
             disabled:bg-gray-300 
             disabled:cursor-not-allowed"
            >
              Update Product
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default UpdateProduct;
