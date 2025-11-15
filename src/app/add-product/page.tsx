"use client";

import { useCreateProductMutation } from "@/redux/fakeApi/fakeApi";
import { IProduct } from "../interface/product.interface";
import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useRouter } from "next/navigation";

const AddProduct = () => {
  const [createProduct] = useCreateProductMutation();
  const router = useRouter();
  const initialValues = {
    title: "",
    price: "",
    category: "",
    image: "",
    rate: "",
    count: "",
    description: "",
  };
  const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    price: Yup.number()
      .required("Price is required")
      .positive("Must be positive"),
    category: Yup.string().required("Category is required"),
    image: Yup.string()
      .url("Invalid image URL")
      .required("Image URL is required"),
    rate: Yup.number().required("Rating is required").min(0).max(5),
    count: Yup.number().required("Count is required").min(0),
    description: Yup.string().required("Description is required"),
  });

  const handleSubmit = async (values: typeof initialValues) => {
    const product: IProduct = {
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

    const res = await createProduct(product);

    if (res.data) {
      console.log("Product added:", res.data);
      router.push("/");
    } else {
      console.log("Failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-xl rounded-xl mt-10 border border-gray-100">
      <h2 className="text-3xl font-semibold mb-8 text-center tracking-tight">
        Add New Product
      </h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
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
                placeholder="Rating (rate)"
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
              className="textarea textarea-bordered w-full h-28 border px-2 rounded"
            />
            <ErrorMessage
              name="description"
              component="p"
              className="text-red-500 text-sm"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full rounded-xl text-lg py-2 bg-amber-200"
          >
            Add Product
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default AddProduct;
