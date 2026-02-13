'use client';

import { useCart, type CartItem } from "@/context/cart-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlusCircle, MinusCircle, Trash2 } from "lucide-react";
import { type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CartControlsProps {
    item: CartItem;
    size?: ButtonProps['size'];
    className?: string;
}

export function CartControls({ item, size = 'default', className }: CartControlsProps) {
    const { 
        isItemInCart, 
        getItemQuantity,
        addToCart, 
        removeFromCart,
        updateQuantity 
    } = useCart();

    const isInCart = isItemInCart(item.id);
    const quantity = getItemQuantity(item.id);

    if (!isInCart) {
        return (
            <Button onClick={() => addToCart(item)} size={size} className={cn(size === 'sm' && 'text-xs justify-center', className)}>
                <PlusCircle className="mr-1 h-4 w-4" /> Add to Cart
            </Button>
        );
    }
    
    return (
        <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" onClick={() => updateQuantity(item.id, quantity - 1)}>
                <MinusCircle className="h-5 w-5" />
            </Button>
            <Input 
                type="number" 
                className="w-14 h-9 text-center" 
                value={quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10) || 1)}
                min="1"
            />
            <Button size="icon" variant="ghost" onClick={() => updateQuantity(item.id, quantity + 1)}>
                <PlusCircle className="h-5 w-5" />
            </Button>
             <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                <Trash2 className="h-5 w-5" />
            </Button>
        </div>
    );
}
