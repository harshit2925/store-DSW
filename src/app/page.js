import { getProducts } from "@/services/products";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return(
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Products</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <li key={product.id}><ProductCard product={product}/></li>
        ))}
      </ul>
    </main>
  );
}