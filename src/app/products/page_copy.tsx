'use client'

import { Product } from "@/models/Product";
import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation";
import styles from './products.module.css';
import { ProductView } from "./ProductView";

const url = "http://localhost:9000/products"
const deleteurl = "http://localhost:9000/products"

export default function ListProducts() {
    const router = useRouter();

    const [products, setProducts] = useState<Product[]>([]);
    const [isMessageVisible, setMessageVisisble] = useState(true);
    useEffect(() => {
        fetchProduct();
    }, [])

    async function fetchProduct() {
        try {
            const response = await axios.get<Product[]>(url);
            console.log(response);
            setProducts(response.data)
        }
        catch (error) {
            console.log(error);

        }
    }

    const editProduct = useCallback((product: Product) => {
        router.push('/products/' + product.id);
    },[products])
    const deleteProduct= useCallback(async(product: Product)=>{
        try {
            await axios.delete(deleteurl + '/' + product.id);

            //copy of product
            const copy_of_product = [...products];
            const index = products.findIndex(item => item.id === product.id);
            copy_of_product.slice(index, 1);
            setProducts(copy_of_product);
            //    setProducts(response.data)        
        }
        catch (error) {
            console.log(error);
            await fetchProduct();

        }
    },[products])


    function calculateTotalPrice(){
        let Total=0;
        products.forEach(e=> {
            if(e?.price){
                Total+=e.price
            }
        });
        return Total;
    }
    return (
        <div>
            <h4>List Products</h4>
           <div>
                Total Price:{calculateTotalPrice()}
            </div>

            {isMessageVisible ?
                <div>
                    This is a page to demonstrate that fetching
                </div> : null}
            <br />
            <button className="btn btn-warning" onClick={() => setMessageVisisble(!isMessageVisible)}>
                {isMessageVisible ? "Hide" : "Show"}
            </button>


            <div style={{ display: "flex", flexFlow: "row wrap", justifyContent: "center" }}>
                {products.map(product => {
                    return (
                        // <div key={product.id} className={styles.product}>
                        //     <p>ID:{product.id}</p>
                        //     <p>Name:{product.name}</p>
                        //     <p>Pric:{product.price}</p>
                        //     <p>Desc:{product.description}</p>
                        //     <div>
                        //         <button className="btn btn-warning" onClick={() => { deleteProduct(product) }}>Delete</button>&nbsp;
                        //         <button className="btn btn-info" onClick={() => { editProduct(product) }}>Edit</button>

                        //     </div>
                        // </div>

                        <ProductView key={product.id} product={product} onDelete={deleteProduct} onEdit={editProduct} />
                    )
                })}
            </div >
        </div>
    )

}