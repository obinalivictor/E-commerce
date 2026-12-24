
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalQuantity: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
   addToCart: (state, action) => {
  const newItem = action.payload

  const quantityToAdd = newItem.quantity ?? 1

  const existingItem = state.items.find(
    (item) => item.id === newItem.id
  )

  if (existingItem) {
    existingItem.quantity += quantityToAdd
  } else {
    state.items.push({
      ...newItem,
      quantity: quantityToAdd,
    })
  }

  state.totalQuantity += quantityToAdd
},



    removeFromCart: (state, action) => {
      const id = action.payload

      const existingItem = state.items.find(
        (item) => item.id === id
      )

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity

        state.items = state.items.filter(
          (item) => item.id !== id
        )
      }
    },



    increaseQuantity: (state, action) => {
  const id = action.payload

  const existingItem = state.items.find(
    (item) => item.id === id
  )

  if (existingItem) {
    existingItem.quantity += 1
    state.totalQuantity += 1
  }
},



decreaseQuantity: (state, action) => {
  const id = action.payload

  const existingItem = state.items.find(
    (item) => item.id === id
  )

  if (existingItem && existingItem.quantity > 1) {
    existingItem.quantity -= 1
    state.totalQuantity -= 1
  }
},


  },
})

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions

export default cartSlice.reducer
