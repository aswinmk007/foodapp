import React from 'react'
import { useContext } from "react";


function Cart() {
  return (
   <div className="min-h-screen bg-white p-5">
  <h1 className="text-2xl font-bold">Cart Summary</h1>

  <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-1">#</th>
            <th className="p-1">Title</th>
            <th className="p-1">Image</th>
            <th className="p-1">Quantity</th>
            <th className="p-1">Price</th>
            <th className="p-1">...</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td className="p-1">1</td>
            <td className="p-1">eller</td>
            <td className="p-1">
              <img src="https://cdn.dummyjson.com/recipe-images/1.webp" alt="" className="w-14 h-14 object-cover rounded" />
            </td>
            <td className="p-1">
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 border rounded">-</button>
                <input
                  className="w-16 text-center border rounded py-1"
                  type="text"
                  placeholder="0"
                  readOnly
                />
                <button className="px-3 py-1 border rounded">+</button>
              </div>
            </td>
            <td className="p-1 text-green-600 font-semibold">₹59995</td>
            <td className="p-1">
              <button className="text-red-500 text-xl">
                <i className="fa-solid fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div className="flex justify-end mt-4 space-x-3">
        <button className="bg-yellow-300  px-4 py-2 rounded">Shop More</button>
      </div>
    </div>

    <div className="shadow-lg border rounded-lg p-6">
      <h5 className="text-lg">Total Product: <b className="text-red-600">1</b></h5>
      <h4 className="text-xl mt-2">Total Amount: <b className="text-red-600">₹999</b></h4>
      <button className="w-full bg-green-600 text-white py-2 rounded mt-5 hover:bg-green-700">Checkout</button>
    </div>

  </div>
</div>

  )
}

export default Cart