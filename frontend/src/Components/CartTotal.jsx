import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import Title from './Title'

const CartTotal = () => {

    const {currency,getCartAmount,delivery_fee} = useContext(ShopContext)

  return (
    <div className='w-full '>
      <div className="text-2xl ">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>
      <div className='flex flex-col pag-2 mt-2 text-sm '>
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>{currency}{getCartAmount()}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
          <p>Delivery Fee</p>
          <p>{currency}{delivery_fee}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
          <b className='font-medium'>Total</b>
          <b className='font-medium'>{currency}{getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee  }.00</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
