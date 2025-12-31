
import { paymentFormSchema, PaymentFormType } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { ShoppingCartIcon } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form'

export default function PaymentForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<PaymentFormType>({
    resolver: zodResolver(paymentFormSchema),
  });

  const router = useRouter();

  const handlePaymentForm:SubmitHandler<PaymentFormType> =(data) => {
   
  }
  return (
    <form className='flex flex-col gap-4' onSubmit={handleSubmit(handlePaymentForm)}>
      <div className="flex flex-col gap-1">
        <label htmlFor="cardHolder" className='text-xs text-gray-500 font-medium'>Name on card</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='cardHolder' placeholder='Aditya Chavan' {...register('cardHolder')} />
        {errors.cardHolder && <p className="text-sm text-red-500">{errors.cardHolder.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="cardNumber" className='text-xs text-gray-500 font-medium'>Card Number</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='cardNumber' placeholder='1234 5678 9012 3456' {...register('cardNumber')} />
        {errors.cardNumber && <p className="text-sm text-red-500">{errors.cardNumber.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="expirationDate" className='text-xs text-gray-500 font-medium'>Expiration Date</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='expirationDate' placeholder='MM/YY' {...register('expirationDate')} />
        {errors.expirationDate && <p className="text-sm text-red-500">{errors.expirationDate.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="cvv" className='text-xs text-gray-500 font-medium'>CVV</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='cvv' placeholder='123' {...register('cvv')} />
        {errors.cvv && <p className="text-sm text-red-500">{errors.cvv.message}</p>}
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Image src="/mastercard.png" alt="Mastercard" width={50} height={25} className="rounded-md"/>
        <Image src="/cards.png" alt="Cards" width={50} height={25} className="rounded-md"/>
        <Image src="/rupay.png" alt="Rupay" width={50} height={25} className="rounded-md"/>
        <Image src="/american.png" alt="American Express" width={50} height={25} className="rounded-md"/>
      </div>
      <button type='submit' className="w-full bg-gray-200 text-black hover:bg-black hover:text-white transition-all duration-300 p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2">
        Checkout
        <ShoppingCartIcon className="w-4 h-4" />
      </button>
    </form>
  )
}
