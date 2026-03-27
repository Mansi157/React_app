'use server'

export async function sayHello(message:string){
    console.log("invoking sayHello:"+message);
    return (
        <div>
            Hello {message}
        </div>
    )

}