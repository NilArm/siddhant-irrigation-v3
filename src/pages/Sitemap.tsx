import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Sitemap = () => {
    const links = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/#products" },
        { name: "Categories", path: "/#categories" },
        { name: "About Us", path: "/#why-choose-us" },
        { name: "Contact", path: "/#contact" },
        { name: "Pre-booking", path: "/prebooking" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Terms of Service", path: "/terms" },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto w-full">
                <h1 className="text-3xl font-bold mb-8">Sitemap</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors border border-border flex justify-between items-center group"
                        >
                            <span className="font-medium">{link.name}</span>
                            <span className="text-muted-foreground text-sm group-hover:text-primary transition-colors">Go &rarr;</span>
                        </Link>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Sitemap;
