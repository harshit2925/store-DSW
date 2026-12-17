import ProductList from "@/components/ProductList";
import { getProducts, getCategories } from "@/services/products";
import { connection } from "next/server";

export default async function Home() {
  await connection();
  const products = await getProducts();
  const categories = await getCategories();

  return(
    <main>
      <section className="bg-black text-white text-center px-6 py-20">
        <h1>Simple things, well chosen.</h1>
        <p className="mt-4 text-gray-300">Clothing, jewellery and electronics in one place.</p>
        <a href="#products" className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-black hover:bg-gray-200">Shop now</a>
    </section>
      <section id="products" className="mx-auto w-full max-w-[1440px] px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold">All products</h2>
      <ProductList products={products} categories={categories} />
    </section>
    </main>
  );
}