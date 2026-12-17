import { getProductById } from "@/services/products";
import Image from "next/image";
import { formatPrice } from "@/utils/formatPrice";
import Link from "next/link";

export default async function ProductPage({params}) {
    const {id} = await params;
    const product = await getProductById(id);

    return(
        <main className="mx-auto w-full max-w-[1440px] px-6 py-10">
             <Link href="/" className="text-sm text-gray-600 hover:text-black hover:underline">
             &larr; Back to Products
             </Link>

             <div className="mt-6 grid gap-10 md:grid-cols-2">
        
                <div className="rounded-xl bg-gray-100 p-10">
                    <Image
                        src={product.image}
                        alt={product.title}
                        width={500}
                        height={500}
                        className="h-80 w-full object-contain mix-blend-multiply md:h-96"
                    />
                    </div>
                    
                    <div className="self-center">
                        <p className="text-xs uppercase tracking-wide text-gray-600">{product.category}</p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight">{product.title}</h1>
                        <p className="mt-3 text-gray-600">
                            <span aria-hidden="true">★</span>
                            <span className="sr-only">Rating:</span> {product.rating.rate} ({product.rating.count} reviews)
                        </p>
                        <p className="mt-6 text-2xl font-semibold">{formatPrice(product.price)}</p>
                        <p className="mt-6 leading-relaxed text-gray-700">{product.description}</p>
                    </div>
                </div>
        </main>
  );
}