import { Suspense } from "react";
import { Outlet } from "@tanstack/react-router";

const Layout = () => {
    return (
        <div className="w-full h-full min-h-screen flex flex-col">
            <main className="w-full max-w-6xl mx-auto h-full px-4 py-8">
                <Suspense fallback={<div>Loading...</div>}>
                    <Outlet />
                </Suspense>
            </main>
        </div>
    );
};


export default Layout;