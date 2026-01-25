import Image from "next/image";
import React from "react";

const Layout=({children}:{children:React.ReactNode})=>{
    return (
    <div className="flex min-h-screen">
        <section>
            <div>

                <Image src="/favicon.ico" alt="logo" className="h-auto"  width={16} height={16}/>
                <div className="space-y-5 text-white">
                    <h1 className="text-black">Mange your files the best way</h1>
                    <p>This is a place where you can store all your documents</p>
                </div>
                <Image src="/favicon.ico" alt="logo" className="h-auto"  width={16} height={16}/>
            </div>
        </section>
    {children}
    </div>)
}


export default Layout;