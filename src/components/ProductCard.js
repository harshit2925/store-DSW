import { formatPrice } from "@/utils/formatPrice";
import Image from "next/image";

export default function ProductCard({product}){
    return(
        <article>
            <Image
            src={product.image}
            alt={product.title}
            width={200}
            height={200}/>
            <h2>{product.title}</h2>
            <p>{formatPrice(product.price)}</p>
            <p>{product.category}</p>
            <p>Rating: {product.rating.rate}/5 ({product.rating.count} reviews)</p>
        </article>
    );
}