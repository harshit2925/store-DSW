import { getProducts } from "@/services/products";
import ProductList from "@/components/ProductList";

export default async function Home() {
  const products = await getProducts();

  return(
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Products</h1>
        <ProductList products={products}/>
      
    </main>
  );
}