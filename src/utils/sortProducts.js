export function sortProducts(products, sortBy){
    const sorted = [...products];

    if(sortBy === "price-low"){
        sorted.sort((a, b) => a.price - b.price);
    }
    if(sortBy === "price-high"){
        sorted.sort((a, b) => b.price - a.price);
    }
    if(sortBy === "rating"){
        sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return sorted;
}