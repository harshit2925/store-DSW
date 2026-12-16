import { formatPrice } from "@/utils/formatPrice";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({product}){
    return(
        <Link href={"/products/" +product.id} className="block h-full">
        <article className="h-full rounded-xl border border-gray-200 p-4 transition hover:-translate-y-1 hover:shadow-lg">
            <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}
            className="h-48 w-full rounded bg-white object-contain p-4"/>
            <h2 className="mt-4 font-semibold">{product.title}</h2>
            <p className="mt-2 text-lg font-bold">{formatPrice(product.price)}</p>
            <p className="text-sm capitalize text-gray-600">{product.category}</p>
            <p className="text-sm text-gray-600">Rating: {product.rating.rate}/5 ({product.rating.count} reviews)</p>
        </article>
        </Link>
    );
}