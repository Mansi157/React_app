import { Customer } from "@/models/Customer";
import { Metadata } from "next";

export async function generateMetadata(props: customerDetailsProp): Promise<Metadata> {
            console.log("rendering customers detail meta...");

    const id = (await props.params).id;
    const url = `${process.env.BASE_URL}/customers/${id}`;
    const response = await fetch(url, { method: "GET" });
    const customer = (await response.json()) as Customer;

    return {
        title: `Awesome App: ${customer.name}`,
        description: "Listing of customers",
        keywords: ["global customer", "Fortune 500"]
    };
}

type customerDetailsProp = {
    params: Promise<{ id: number }>
}
export default async function CustomerDetails(props: customerDetailsProp) {
        console.log("rendering customers detail...");

    const id = (await props.params).id;
    const url = `${process.env.BASE_URL}/customers/${id}`;
    const response = await fetch(url, { method: "GET" });
    const customer = (await response.json()) as Customer;

    return (
        <div>
            <h4>Customer Details</h4>

            <div>
                <p>Id: {customer.id}</p>
                <p>Name: {customer.name}</p>
                <p>Location: {customer.location}</p>
            </div>
        </div>
    )
}