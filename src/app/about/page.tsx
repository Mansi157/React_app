import { headers } from "next/headers";
export const revalidate=60;



export default async function () {
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log("rendering about..");
  //const contentTypeHeader=(await headers()).get("Content-type")
    return (
        <div className="alert alert-info">
            <h4>Next.js Training Application</h4>
            <p>Application to demonstrate the feature if React and Next.js</p>

        </div>
    )
}
//export const dynamic = 'force-dynamic'
