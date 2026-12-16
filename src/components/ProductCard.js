import { formatPrice } from "@/utils/formatPrice";
import Image from "next/image";

export default function ProductCard({product}){
    return(
        <article className="h-full rounded-lg border border-gray-600 p-4">
            <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="h-48 w-full rounded bg-white object-contain p-4"/>
            <h2 className="mt-4 font-semibold">{product.title}</h2>
            <p className="mt-2 text-lg font-bold">{formatPrice(product.price)}</p>
            <p>{product.category}</p>
            <p>Rating: {product.rating.rate}/5 ({product.rating.count} reviews)</p>
        </article>
    );
}