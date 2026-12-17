import ProductList from "@/components/ProductList";
import { getProducts, getCategories } from "@/services/products";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  await connection();
  const products = await getProducts();
  const categories = await getCategories();

  return(
    <main>
      <section className="bg-gray-100">
  <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
    <div>
      <h1 className="text-5xl font-bold tracking-tight lg:text-7xl">Simple things, well chosen.</h1>
      <p className="mt-6 max-w-md text-lg text-gray-600">
        Clothing, jewellery and electronics in one place.
      </p>
      <a href="#products" className="mt-8 inline-block rounded-full bg-black px-8 py-3 text-white transition hover:bg-gray-700">
        Shop now
      </a>
    

    
     
    </div>
  </div>
</section>
      <section id="products" className="mx-auto w-full max-w-[1440px] px-6 py-12">
      <h2 className="mb-6 text-2xl font-bold">All products</h2>
      <ProductList products={products} categories={categories} />
    </section>
    </main>
  );
}