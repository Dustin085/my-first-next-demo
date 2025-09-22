import Navbar from "../components/Navbar";

function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <main className="">
            <Navbar />
            {children}
        </main>
    );
}

export default Layout;