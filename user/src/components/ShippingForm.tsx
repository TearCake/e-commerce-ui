
import { shippingFormSchema, ShippingFormType } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form'

export default function ShippingForm({setShippingForm}:{setShippingForm: (data: ShippingFormType) => void}) {
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingFormType>({
    resolver: zodResolver(shippingFormSchema),
  });

  const router = useRouter();

  const handleShippingForm:SubmitHandler<ShippingFormType> =(data) => {
    setShippingForm(data);
    router.push("/cart?step=3");
  }
  return (
    <form className='flex flex-col gap-4' onSubmit={handleSubmit(handleShippingForm)}>
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className='text-xs text-gray-500 font-medium'>Name</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='name' placeholder='Aditya Chavan' {...register('name')} />
        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className='text-xs text-gray-500 font-medium'>Email</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='email' id='email' placeholder='aditya@example.com' {...register('email')} />
        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className='text-xs text-gray-500 font-medium'>Phone</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='phone' placeholder='123-456-7890' {...register('phone')} />
        {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="address" className='text-xs text-gray-500 font-medium'>Address</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='address' placeholder='Thane' {...register('address')} />
        {errors.address && <p className="text-sm text-red-500">{errors.address.message}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="city" className='text-xs text-gray-500 font-medium'>City</label>
        <input className='border-b border-gray-200 py-2 outline-none text-sm' type='text' id='city' placeholder='Mumbai' {...register('city')} />
        {errors.city && <p className="text-sm text-red-500">{errors.city.message}</p>}
      </div>
      <button type='submit' className="w-full bg-gray-200 text-black hover:bg-black hover:text-white transition-all duration-300 p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2">
        Continue
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  )
}
