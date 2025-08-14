import React, { useEffect } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Verify = () => {

    const {navigate,token,setCartItems,backendUrl } = useContext(ShopContext)
    const [searchParams,setSearchParams] = useSearchParams()

    const success = searchParams.get('success')
    const orderId = searchParams.get('orderId')

    const verifyPayment = async () => {
         try {
            if(!token){
                return null
            }
            const response = await axios.post(backendUrl + '/api/order/verifyStripe', {orderId,success}, {headers: {token}})
            if(response.data.success === true){
                setCartItems({})
                navigate('/order')
            } else {
                navigate('/cart')
                toast.error(response.data.message)
                console.log(response.data.message)
            }
         } catch (error) {
            console.log(error);
            toast.error(error.message);
         }
    }

    useEffect(()=>{
         verifyPayment()
    },[token])

  return (
    <div>

    </div>
  )
}

export default Verify