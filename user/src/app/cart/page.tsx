"use client";

import PaymentForm from "@/components/PaymentForm";
import ShippingForm from "@/components/ShippingForm";
import useCartStore from "@/stores/cartStore";
import { CartType, ShippingFormType } from "@/types";
import { ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const steps = [
    {
        id: 1,
        title: "Shopping Cart",
    },
    {
        id: 2,
        title: "Shipping Details",
    },
    {
        id: 3,
        title: "Payment Method",
    },
]

/*const cartItems: CartType = [
    {
        id: 1,
        name: "Adidas CoreFit T-Shirt",
        shortDescription:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        price: 3999,
        sizes: ["s", "m", "l", "xl", "xxl"],
        colors: ["gray", "purple", "green"],
        images: {
            gray: "/products/1g.png",
            purple: "/products/1p.png",
            green: "/products/1gr.png",
        },
        quantity: 1,
        selectedSize: "m",
        selectedColor: "gray",
    },
    {
        id: 2,
        name: "Puma Ultra Warm Zip",
        shortDescription:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        price: 5999,
        sizes: ["s", "m", "l", "xl"],
        colors: ["gray", "green"],
        images: { gray: "/products/2g.png", green: "/products/2gr.png" },
        quantity: 1,
        selectedSize: "m",
        selectedColor: "gray",
    },
    {
        id: 3,
        name: "Nike Air Essentials Pullover",
        shortDescription:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        description:
            "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
        price: 6999,
        sizes: ["s", "m", "l"],
        colors: ["green", "blue", "black"],
        images: {
            green: "/products/3gr.png",
            blue: "/products/3b.png",
            black: "/products/3bl.png",
        },
        quantity: 1,
        selectedSize: "l",
        selectedColor: "black",
    },
];*/

export default function CartPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [shippingForm, setShippingForm] = useState<ShippingFormType>();

    const activeStep = parseInt(searchParams.get("step") || "1");
    
    const { cart, removeFromCart } = useCartStore();

    return (
        <div className="flex flex-col gap-8 items-center justify-center mt-12">
            <h1 className="text-2xl font-medium">Your Shopping Cart</h1>
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                {steps.map((step) => (
                    <div className={`flex items-center gap-2 border-b-2 pb-2 ${activeStep === step.id ? "border-black" : "border-gray-300"}`} key={step.id}>
                        <div className={`w-6 h-6 flex items-center justify-center rounded-full p-4 text-white ${activeStep === step.id ? "bg-black" : "bg-gray-200"}`}>{step.id}</div>
                        <p className={`text-sm font-medium ${activeStep === step.id ? "text-black" : "text-gray-300"}`}>{step.title}</p>
                    </div>
                ))}
            </div>

            <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-16 ">
                <div className="w-full lg:w-7/12 shadow-lg border-1 border-gray-300 p-8 rounded-lg flex flex-col gap-8">
                {activeStep === 1 ? (
                    cart.map((item) => (
                        <div className="flex items-center justify-between" key={item.id+item.selectedColor+item.selectedSize}>
                            <div className="flex gap-8">
                                <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                                    <Image src={item.images[item.selectedColor]} alt={item.name} fill className="object-contain"/>
                                </div>
                                <div className= "flex flex-col justify-between">
                                    <div className="flex flex-col gap-2">
                                        <p className="text-sm font-medium">{item.name}</p>
                                        <p className="text-xs text-gray-500">Quantity : {item.quantity}</p>
                                        <p className="text-xs text-gray-500">Color : {item.selectedColor.toUpperCase()}</p>
                                        <p className="text-xs text-gray-500">Size : {item.selectedSize.toUpperCase()}</p>
                                    </div>
                                    <p className="font-medium">₹{item.price}</p>
                                </div>
                            </div>
                            <button onClick={()=>removeFromCart(item)} className="w-8 h-8 rounded-full bg-red-100 text-red-400 hover:bg-red-200 transition-full duration-300 flex items-center justify-center cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    ))
                ) : activeStep === 2 ? <ShippingForm setShippingForm={setShippingForm} /> : activeStep === 3 && shippingForm ? <PaymentForm /> : <p className="text-sm text-gray-500">Please fill the form to continue</p>}
                </div>
                <div className="w-full lg:w-5/12 shadow-lg border-1 border-gray-300 p-8 rounded-lg flex flex-col gap-8 h-max">
                    <h2 className="font-semibold">Cart Details</h2>
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Subtotal</p>
                            <p className="font-semibold">₹{cart.reduce((total, item) => total + item.price * item.quantity, 0)}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Discount (10%)</p>
                            <p className="font-semibold">₹ 100</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">Shipping Fee</p>
                            <p className="font-semibold">₹ 100</p>
                        </div>
                        <hr className="border-gray-500"/>
                        <div className="flex justify-between">
                            <p className="text-gray-800">Total Amount</p>
                            <p className="font-semibold">₹{cart.reduce((total, item) => total + item.price * item.quantity, 0)}</p>
                        </div>
                    </div>
                    {activeStep === 1 &&<button onClick={()=>router.push("/cart?step=2", {scroll:false})} className="w-full bg-gray-200 text-black hover:bg-black hover:text-white transition-all duration-300 p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2">
                        Continue
                        <ArrowRight className="w-4 h-4" />
                    </button>}
                </div>
            </div>
        </div>
    )
}
