import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, Plus, Check, X, Filter, ChevronLeft, ChevronRight, Package, Send } from 'lucide-react';
import { toast } from 'sonner';

import { useExcelProducts } from '@/hooks/useExcelProducts';
import ProductImage from '@/components/ProductImage';
import { cn } from '@/lib/utils';

import { useNavigate, useSearchParams } from 'react-router-dom';

const PrebookingPage = () => {
    const { trans } = useLanguage();
    const { products, loading } = useExcelProducts();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedProducts, setSelectedProducts] = useState<number[]>([]);
    const [searchParams, setSearchParams] = useSearchParams();

    // Auto-select product from URL
    useEffect(() => {
        const productIdFromUrl = searchParams.get('product');
        if (productIdFromUrl && products.length > 0) {
            const id = parseInt(productIdFromUrl);
            if (!isNaN(id)) {
                const productExists = products.some(p => p.id === id);
                if (productExists && !selectedProducts.includes(id)) {
                    setSelectedProducts(prev => [...prev, id]);
                    toast.success(trans.prebooking.page.added);
                    // Clear the param so it doesn't re-add on refresh if user removes it
                    const newParams = new URLSearchParams(searchParams);
                    newParams.delete('product');
                    setSearchParams(newParams, { replace: true });
                }
            }
        }
    }, [products, searchParams, selectedProducts, setSearchParams, trans.prebooking.page.added]);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 12;

    // Filter products
    const filteredProducts = products.filter(product => {
        const term = searchTerm.toLowerCase();
        const matchesSearch =
            product.productName.toLowerCase().includes(term) ||
            product.tags.toLowerCase().includes(term) ||
            product.company.toLowerCase().includes(term);
        const matchesCategory = selectedCategory === 'all' || product.productCategory === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Calculate pagination details
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    // Reset to first page when filters change
    useEffect(() => { // eslint-disable-next-line react-hooks/exhaustive-deps
        setCurrentPage(1);
    }, [searchTerm, selectedCategory]);

    // Toggle product selection
    const toggleProduct = (id: number) => {
        if (selectedProducts.includes(id)) {
            setSelectedProducts(selectedProducts.filter(pId => pId !== id));
        } else {
            setSelectedProducts([...selectedProducts, id]);
            toast.success(trans.prebooking.page.added);
        }
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedProducts.length === 0) {
            toast.error("Please select at least one product");
            return;
        }

        setIsSubmitting(true);

        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;
        const village = (form.elements.namedItem('village') as HTMLInputElement).value;

        // Format selected products for email
        const productList = selectedProducts.map((id, index) => {
            const product = products.find(p => p.id === id);
            return `${index + 1}. ${product?.productName} (${product?.productCategory})`;
        }).join('\n');

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_PREBOOKING_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast.error("Email service configuration missing. Please contact support.");
            console.error("EmailJS env vars missing");
            setIsSubmitting(false);
            return;
        }

        try {
            await import('@emailjs/browser').then(emailjs =>
                emailjs.default.send(
                    serviceId,
                    templateId,
                    {
                        name,
                        phone,
                        village,
                        product_list: productList
                    },
                    publicKey
                )
            );

            toast.success("Enquiry submitted successfully! We will contact you soon.");
            setSelectedProducts([]);
            form.reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            toast.error("Failed to submit enquiry. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const categories = Array.from(new Set(products.map(p => p.productCategory)));

    return (
        <div className="min-h-screen flex flex-col bg-background animate-fade-in">
            <Navbar />

            <div className="relative pt-24 pb-12 bg-muted/30 border-b border-border/50">
                <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4 animate-fade-in">
                        <Package className="w-3.5 h-3.5" />
                        <span>Pre-booking Available</span>
                    </div>
                    <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight animate-fade-in delay-100">
                        <span className="gradient-text">{trans.prebooking.page.title}</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8 animate-fade-in delay-200">
                        Secure your agricultural equipment for the upcoming season. Browse our catalogue and send us an enquiry list.
                    </p>

                    {/* Enhanced Search & Filter */}
                    <div className="max-w-3xl mx-auto bg-card rounded-xl shadow-lg border border-border/50 p-2 flex flex-col sm:flex-row gap-2 animate-fade-in delay-300">
                        <div className="relative flex-grow group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 group-focus-within:text-primary transition-colors w-5 h-5" />
                            <Input
                                className="pl-10 border-none shadow-none bg-transparent h-12 text-base focus-visible:ring-0"
                                placeholder={trans.prebooking.page.searchPlaceholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="sm:w-1/3 relative border-t sm:border-t-0 sm:border-l border-border/50">
                            <div className="relative h-full">
                                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/70 w-4 h-4 pointer-events-none" />
                                <select
                                    className="w-full h-12 pl-10 pr-4 appearance-none bg-transparent border-none text-sm font-medium focus:outline-none cursor-pointer text-foreground"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    <option value="all">{trans.prebooking.page.allCategories}</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Product Grid */}
                    <div className="lg:col-span-8 xl:col-span-9">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold font-display">Products</h2>
                            <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                                {filteredProducts.length} results
                            </span>
                        </div>

                        {loading && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <div key={n} className="h-80 bg-muted/50 rounded-xl animate-pulse" />
                                ))}
                            </div>
                        )}

                        {!loading && filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-muted/30 rounded-xl border border-dashed border-border">
                                <Search className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
                                <h3 className="text-lg font-medium">No products found</h3>
                                <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
                                <Button
                                    variant="link"
                                    onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                                    className="mt-2"
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        )}

                        {!loading && filteredProducts.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {currentProducts.map(product => {
                                    const isSelected = selectedProducts.includes(product.id);
                                    return (
                                        <div
                                            key={product.id}
                                            className={cn(
                                                "group card-product flex flex-col h-full border border-border/50 hover:border-primary/20",
                                                isSelected ? "ring-2 ring-primary/50" : ""
                                            )}
                                        >
                                            <div className="relative aspect-[4/3] bg-white p-6 flex items-center justify-center overflow-hidden border-b border-border/50">
                                                <ProductImage
                                                    src={product.image}
                                                    alt={product.productName}
                                                    className="w-full h-full object-contain transition-all duration-500 group-hover:scale-110"
                                                    fallbackText="Image not available"
                                                />
                                                {/* Category Badge */}
                                                <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-muted-foreground border border-border/50">
                                                    {product.productCategory}
                                                </div>


                                            </div>

                                            <div className="p-5 flex-grow flex flex-col">
                                                <div className="mb-2">
                                                    <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                                                        {product.productName}
                                                    </h3>

                                                </div>

                                                <div className="mt-auto pt-4 flex items-center justify-between">
                                                    <Button
                                                        size="sm"
                                                        variant={isSelected ? "default" : "outline"}
                                                        onClick={() => toggleProduct(product.id)}
                                                        className={cn("w-full transition-all", isSelected ? "" : "hover:border-primary/50 hover:text-primary")}
                                                    >
                                                        {isSelected ? (
                                                            <>
                                                                <Check className="w-4 h-4 mr-1.5" />
                                                                {trans.prebooking.page.added}
                                                            </>
                                                        ) : (
                                                            <>
                                                                {trans.prebooking.page.addToEnquiry}
                                                            </>
                                                        )}
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Pagination Controls */}
                        {!loading && totalPages > 1 && (
                            <div className="flex justify-center items-center gap-2 mt-12">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className="h-10 w-10"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </Button>

                                <div className="flex items-center gap-1 mx-2">
                                    <span className="text-sm font-medium">
                                        Page {currentPage} of {totalPages}
                                    </span>
                                </div>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className="h-10 w-10"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Enquiry Form Sidebar */}
                    <div className="lg:col-span-4 xl:col-span-3">
                        <div className="sticky top-24 space-y-4">
                            <div className="bg-card border border-border shadow-card rounded-xl overflow-hidden">
                                <div className="bg-primary/5 p-4 border-b border-border/50 flex items-center gap-3">
                                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                                        <ShoppingCart className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg leading-none">{trans.prebooking.page.selectedItems}</h3>
                                        <p className="text-xs text-muted-foreground mt-1">{selectedProducts.length} items in list</p>
                                    </div>
                                </div>

                                <div className="p-4">
                                    {selectedProducts.length > 0 ? (
                                        <div className="mb-6 space-y-2 max-h-[30vh] overflow-y-auto custom-scrollbar pr-1">
                                            {selectedProducts.map(id => {
                                                const prod = products.find(p => p.id === id);
                                                return (
                                                    <div key={id} className="group flex justify-between items-start text-sm p-3 bg-muted/40 rounded-lg border border-transparent hover:border-border transition-colors">
                                                        <div className="pr-2">
                                                            <div className="font-medium">{prod?.productName}</div>
                                                            <div className="text-xs text-muted-foreground">{prod?.productCategory}</div>
                                                        </div>
                                                        <button
                                                            onClick={() => toggleProduct(id)}
                                                            className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity p-1 bg-white dark:bg-black rounded shadow-sm"
                                                        >
                                                            <X className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    ) : (
                                        <div className="text-center py-8 px-4 text-muted-foreground border-2 border-dashed border-border/50 rounded-lg mb-6 bg-muted/20">
                                            <Package className="w-10 h-10 mx-auto mb-2 opacity-20" />
                                            <p className="text-sm">Your enquiry list is empty.</p>
                                            <p className="text-xs mt-1 opacity-70">Add products to send an enquiry.</p>
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                                                {trans.prebooking.page.form.name}
                                            </label>
                                            <Input required name="name" placeholder={trans.prebooking.page.form.name} className="bg-muted/30" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                                                {trans.prebooking.page.form.phone}
                                            </label>
                                            <Input required name="phone" type="tel" placeholder={trans.prebooking.page.form.phone} className="bg-muted/30" />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground ml-1">
                                                {trans.prebooking.page.form.village}
                                            </label>
                                            <Input required name="village" placeholder={trans.prebooking.page.form.village} className="bg-muted/30" />
                                        </div>

                                        <Button
                                            type="submit"
                                            className="w-full btn-primary h-12 shadow-md mt-2 font-bold tracking-wide"
                                            size="lg"
                                            disabled={isSubmitting || selectedProducts.length === 0}
                                        >
                                            {isSubmitting ? (
                                                <span className="flex items-center gap-2">
                                                    <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                                    Sending...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2">
                                                    <Send className="w-4 h-4" />
                                                    {trans.prebooking.page.submitEnquiry}
                                                </span>
                                            )}
                                        </Button>

                                        <p className="text-[10px] text-center text-muted-foreground px-2 text-balance leading-relaxed">
                                            By submitting, you agree to being contacted by our sales team. We will check stock availability and get back to you.
                                        </p>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PrebookingPage;
