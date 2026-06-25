'use client';

import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface AddToCartClientProps {
  productId: string;
}

export default function AddToCartClient({ productId }: AddToCartClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);
  const router = useRouter();

  const handleAddToCart = async () => {
    setAdding(true);
    try {
      await addToCart(productId, quantity);
      toast.success('Added to Cart');
    } catch (error: any) {
      if (error?.response?.status === 401) {
        toast.error('Please sign in to add to cart');
        router.push('/ap/signin');
      } else {
        toast.error('Failed to add to cart');
      }
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      <select 
        className="mt-3 w-full rounded border border-stone-400 px-3 py-2"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {[1, 2, 3, 4, 5].map(num => (
          <option key={num} value={num}>Quantity: {num}</option>
        ))}
      </select>
      <button
        type="button"
        disabled={adding}
        onClick={handleAddToCart}
        className="mt-3 w-full rounded-full bg-[#ffd814] py-2 hover:bg-[#f7ca00] disabled:opacity-50"
      >
        {adding ? 'Adding...' : 'Add to cart'}
      </button>
    </>
  );
}
