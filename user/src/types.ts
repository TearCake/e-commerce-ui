import {email, z} from 'zod';

export type ProductType = {
    id: string | number;
    name: string;
    shortDescription: string;
    description: string;
    price: number;
    sizes: string[];
    colors: string[];
    images: Record<string, string>;
}

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
    quantity: number;
    selectedSize: string;
    selectedColor: string;
}

export type CartType = CartItemType[];

export const shippingFormSchema = z.object({
    name:z.string().min(2, 'Name must be at least 2 characters long'),
    email:z.email().min(2, 'Invalid email address'),
    phone:z.string().min(7, 'Phone number must be between 7 and 12 digits!').max(12, 'Phone number must be between 7 and 12 digits!').regex(/^[0-9]+$/, 'Phone number must contain only digits'),
    address:z.string().min(1, 'Address must be at least 1 characters long'),
    city:z.string().min(1, 'City must be at least 1 characters long'),
});
export type ShippingFormType = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
    cardHolder:z.string().min(2, 'Card Holder name is required'),
    cardNumber:z.string().min(16, 'Invalid card number').max(16, 'Invalid card number').regex(/^[0-9]+$/, 'Card number must contain only digits'),
    expirationDate:z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiration date must be in MM/YY format'),
    cvv:z.string().min(3, 'CVV must be 3 digits').max(3, 'CVV must be 3 digits').regex(/^[0-9]+$/, 'CVV must contain only digits'),
});
export type PaymentFormType = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};