import { getProducts } from "@/services/products";
import ProductCard from "@/components/ProductCard";

export default async function Home() {
  const products = await getProducts();

  return(
    <main>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}><ProductCard product={product}/></li>
        ))}
      </ul>
    </main>
  );
}