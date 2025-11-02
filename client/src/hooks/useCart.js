import { useCart as useCartCtx } from '../context/CartContext.jsx'

export function useCart(){
  return useCartCtx()
}
