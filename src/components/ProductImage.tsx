import { useState, useEffect } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackText?: string;
}

const ProductImage = ({ src, alt, className, fallbackText, ...props }: ProductImageProps) => {
    const [imgSrc, setImgSrc] = useState<string | undefined>(src);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setImgSrc(src);
        setHasError(false);
    }, [src]);

    const handleError = () => {
        if (hasError || !imgSrc) return;

        const extensions = ['.png', '.jpg', '.jpeg', '.webp'];
        const currentExt = extensions.find(ext => imgSrc.toLowerCase().endsWith(ext));

        if (currentExt) {
            const nextIndex = extensions.indexOf(currentExt) + 1;
            if (nextIndex < extensions.length) {
                // Try next extension
                const basePath = imgSrc.slice(0, -currentExt.length);
                setImgSrc(`${basePath}${extensions[nextIndex]}`);
                return;
            }
        }

        setHasError(true);
    };

    if (hasError) {
        return (
            <div className={cn("w-full h-full flex flex-col items-center justify-center bg-muted text-muted-foreground p-4", className)}>
                <ImageOff className="w-8 h-8 mb-2 opacity-50" />
                {fallbackText && <span className="text-xs text-center">{fallbackText}</span>}
            </div>
        );
    }

    return (
        <img
            src={imgSrc}
            alt={alt}
            className={className}
            onError={handleError}
            {...props}
        />
    );
};

export default ProductImage;
