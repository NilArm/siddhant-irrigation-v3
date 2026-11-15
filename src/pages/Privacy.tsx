import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const Privacy = () => {
    const { trans } = useLanguage();

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto w-full">
                <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
                <div className="prose max-w-none space-y-4 text-muted-foreground">
                    <p>Last Updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">1. Information We Collect</h2>
                    <p>
                        When you visit **Siddhant Irrigation**, we may collect personal information such as your name, email address, and phone number when you fill out our contact or enquiry forms.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">2. How We Use Your Information</h2>
                    <p>
                        We use the information we collect to communicate with you, process your orders/enquiries, and improve our services. We do not sell your personal data to third parties.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">3. Cookies</h2>
                    <p>
                        Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings.
                    </p>

                    <h2 className="text-xl font-semibold text-foreground mt-6">4. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:siddhantirrigation@yahoo.com" className="text-primary hover:underline">siddhantirrigation@yahoo.com</a>.
                    </p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Privacy;
