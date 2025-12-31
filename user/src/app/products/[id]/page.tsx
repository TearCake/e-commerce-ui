import ProductInteraction from "@/components/ProductInteraction";
import { ProductType } from "@/types"
import Image from "next/image"

const product: ProductType = {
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
}

export const generateMetadata = async ({ params }: { params: { id: string } }) => {
    return {
        title: product.name,
        description: product.shortDescription,
    }
}

export default async function ProductPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ color: string, size: string }> }) {
    const { size, color } = await searchParams;
    const selectedSize = (size || product.sizes[0] as string);
    const selectedColor = (color || product.colors[0] as string);
    return (
        <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12">
            <div className="w-full lg:w-5/12 relative aspect-[2/3]">
                <Image src={product.images[selectedColor]} alt={product.name} fill className="object-contain rounded-md" />
            </div>

            <div className="w-full lg:w-7/12 flex flex-col gap-4">
                <h1 className="text-2xl font-medium">{product.name}</h1>
                <p className="text-gray-500">{product.description}</p>
                <h2 className="text-2xl font-semibold">₹ {product.price}</h2>

                <ProductInteraction product={product} selectedSize={selectedSize} selectedColor={selectedColor} />

                <div className="flex items-center gap-2 mt-4">
                    <Image src="/mastercard.png" alt="Mastercard" width={50} height={25} className="rounded-md" />
                    <Image src="/cards.png" alt="Cards" width={50} height={25} className="rounded-md" />
                    <Image src="/rupay.png" alt="Rupay" width={50} height={25} className="rounded-md" />
                    <Image src="/american.png" alt="American Express" width={50} height={25} className="rounded-md" />
                </div>
                <p className="text-gray-500 text-xs">By clicking "Buy Now", you agree to our terms and conditions.</p>
            </div>
        </div>
    )
}
