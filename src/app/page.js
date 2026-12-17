import ProductList from "@/components/ProductList";
import { getProducts, getCategories } from "@/services/products";

export default async function Home() {
  const products = await getProducts();
  const categories = await getCategories();

  return(
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Products</h1>
        <ProductList products={products} categories={categories}/>
      
    </main>
  );
}