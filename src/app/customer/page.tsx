import { Customer } from '@/models/Customer'
import { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

export const metadata: Metadata = {
    title: "Awesome App: Customers",
    description: "Listing of customers",
    keywords: ["global customer", "Fortune 500"]
}

export default async function CustomerListing(){
    await new Promise(resolve => setTimeout(resolve,3000));
    return(
        <div>

            <h4> Customer Listing</h4>
            <Suspense fallback ={<div className='alert alert-danger'>Loading customer #1</div>}>
            <CustomerList  timeout={7000}/>

            </Suspense>
            <Suspense fallback ={<div className='alert alert-warning'>Loading customer #1</div>}>
            <CustomerList  timeout={9000}/>

            </Suspense>
        </div>
    )
}

export async function CustomerList( {timeout}:{timeout:number}) {
    await new Promise(resolve => setTimeout(resolve,timeout));

    console.log("rendering customers...");
    const url = `${process.env.BASE_URL}/customers`;
    const response = await fetch(url, { method: "GET",cache:"no-store" });
    const customers = await response.json() as Customer[];

    return (
        <div>
            <h6>Customer</h6>
            <table className='table'>
                <thead>
                    <tr>
                        <th>Customer Id</th>
                        <th>Name</th>
                        <th>Location</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map(c => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td><Link href ={"/customer/"+c.id}>{c.name}</Link></td>
                            <td>{c.location}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
