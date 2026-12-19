import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto w-full">
                <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
                <div className="prose max-w-none space-y-4 text-muted-foreground">
                    <p>Last Updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using the **Siddhant Irrigation** website, you agree to be bound by these Terms of Service.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">2. Product Information</h2>
                    <p>
                        We strive to provide accurate product descriptions and pricing. However, we do not warrant that all content is error-free. Prices and availability are subject to change without notice.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">3. Intellectual Property</h2>
                    <p>
                        All content on this website, including text, graphics, and logos, is the property of Siddhant Irrigation and protected by copyright laws.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">4. Limitation of Liability</h2>
                    <p>
                        Siddhant Irrigation shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or products.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">5. Contact</h2>
                    <p>
                        For any questions regarding these terms, please contact us at <a href="mailto:siddhantirrigation@yahoo.com" className="text-primary hover:underline">siddhantirrigation@yahoo.com</a>.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Terms;
