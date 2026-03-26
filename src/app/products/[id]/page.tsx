

'use client'
import { Product } from "@/models/Product";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState,MouseEvent } from "react";
import ListProducts from "../page";

const url = "http://localhost:9000/products";

export default function EditProductPage() {
    
    const [product, setProduct] = useState<Product | null>(null);
    const param = useParams();
    const router = useRouter();


    useEffect(() => {
        async function fetchProduct() {
            try {
                const response = await axios.get(`${url}/${param.id}`);
                setProduct(response.data);
            } catch (error) {
                console.error(error);
            }
        }
        fetchProduct();
    }, [param.id]);

    async function handleSave() {
        try {
            if (product) {
                await axios.put(`${url}/${product.id}`, product);
                alert("Product updated successfully!");
            }
        } catch (error) {
            console.error(error);
            alert("Failed to update product");
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        if (product) {
            setProduct({
                ...product,
                [e.target.name]: e.target.value,
            });
        }

        // const value=e.target.value;
        // const copy={...product};
        // copy.name=value;
        // setProduct(copy);
    }
    function cancel(evt:MouseEvent<HTMLButtonElement>) {
        evt.preventDefault();
        router.back();
        //router.push('/products/');
//we can ue router.back();
    }
    return (
        <div className="container mt-4">
            <h4 className="mb-3">Edit Product: {param.id}</h4>

            
                <form className="card p-3 shadow-sm">
                    <div className="mb-3">
                        <input
                            type="text"
                            name="name"
                            value={product?.imageurl}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={product?.name}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Price</label>
                        <input
                            type="number"
                            name="price"
                            value={product?.price}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            name="description"
                            value={product?.description}
                            onChange={handleChange}
                            className="form-control"
                        />
                    </div>
                    <div>
                        <button type="button" onClick={handleSave} className="btn btn-primary">
                            Save
                        </button>   &nbsp;
                        <button type="button" onClick={cancel} className="btn btn-warning">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>

    )}