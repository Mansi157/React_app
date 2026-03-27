import path from "path";
import fs from 'fs/promises';
import { NextResponse } from "next/server";

type Supplier = {
    id: number;
    name: string;
    contactPerson: string;
    email: string;
    location: string;
}

export async function GET(request: Request) {

    const url = new URL(request.url);
    const query = url.searchParams.get('q');

    //connect to DB, invoke and endpoint, any server code
    const filepath = path.join(process.cwd(), "data", "suppliers.json");
    const fileContent = await fs.readFile(filepath, 'utf-8');
    const suppliers = JSON.parse(fileContent) as Supplier[];

    if (!query) {
        return NextResponse.json(suppliers);
    }
    else {
        const filterrdData = suppliers.filter(item =>
            item.name.toLocaleLowerCase().includes(query.toLowerCase())
            || item.contactPerson.toLocaleLowerCase().includes(query.toLocaleLowerCase()) ||
            item.email.toLocaleLowerCase().includes(query.toLocaleLowerCase()) || item.location.toLocaleLowerCase().includes(query.toLocaleLowerCase()))


        return NextResponse.json(filterrdData);
    }
}