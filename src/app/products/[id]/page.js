import { getProductById } from "@/services/products";
import Image from "next/image";
import { formatPrice } from "@/utils/formatPrice";
import Link from "next/link";

export default async function ProductPage({params}) {
    const {id} = await params;
    const product = await getProductById(id);

    return(
        <main className="p-6">
             <Link href="/" className="mb-4 inline-block underline">
             Back to Products
             </Link>
            <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="mb-6 h-80 w-full max-w-md rounded bg-white object-contain p-6"
            />
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <p>{formatPrice(product.price)}</p>
            <p>{product.category}</p>
            <p className="mt-4">{product.description}</p>
            <p>Rating: {product.rating.rate}/5 ({product.rating.count} reviews)</p>
        </main>
    );
}