import { Suspense } from "react";
import { Outlet } from "@tanstack/react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";

const Layout = () => {
    return (
        <div className="w-full h-full min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 w-full flex flex-col">
                <Suspense fallback={<div>Loading...</div>}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};


export default Layout;