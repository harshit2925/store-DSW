import { formatPrice } from "@/utils/formatPrice";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({product}){
    return(
        <Link href={"/products/" +product.id} className="group block h-full">
        <article className="flex h-full flex-col">
            <div className="overflow-hidden rounded-xl bg-gray-100">
                <Image
                src={product.image}
                alt={product.title}
                width={200}
                height={200}
                className="h-64 w-full object-contain p-8 mix-blend-multiply transition duration-300 group-hover:scale-105"/>
            </div>
           <p className="mt-4 text-xs uppercase tracking-wide text-gray-600">{product.category}</p>
            <h3 className="mt-1 truncate font-medium">{product.title}</h3>
            <div className="mt-2 flex items-center justify-between">
                <p className="font-semibold">{formatPrice(product.price)}</p>
                <p className="text-sm text-gray-600">
                    <span aria-hidden="true">★</span>
                    <span className="sr-only">Rating:</span> {product.rating.rate} ({product.rating.count})
                </p>
            </div>
        </article>
        </Link>
    );
}