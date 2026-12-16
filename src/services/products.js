import {request} from "./api";

export function getProducts(){
    return request("/products");
} 
export function getCategories(){
    return request("/products/categories");
} 
export function getProductById(id){
    return request("/products/" + id );
} 
