
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { useGetProductsQuery } from './features/product/productApi'

import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from './features/cart/cartSlice'

function App() {
  const dispatch = useDispatch()

  // PRODUCT DETAILS STATE
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState('Black')
  const [selectedSize, setSelectedSize] = useState('M')
  const [activeTab, setActiveTab] = useState('details')

  // CART STATE
  const cartItems = useSelector((state) => state.cart.items)
  const totalQuantity = useSelector((state) => state.cart.totalQuantity)

  // FETCH PRODUCTS
  const { data, isLoading, isError } = useGetProductsQuery()

  if (isLoading) {
    return <h1>Loading products...</h1>
  }

  if (isError) {
    return <h1>Something went wrong!</h1>
  }

  return (
    <div className="p-6">

      <h1 className="mb-6 text-3xl font-bold text-blue-600">
        Our Products
      </h1>

      {/* SHOPPING CART */}
      <div className="mb-8 rounded-lg border p-4">

        <h2 className="mb-4 text-xl font-bold">
          Shopping Cart ({totalQuantity})
        </h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 border-b py-4"
            >
              <div>
                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p>Price: ${item.price}</p>

                <p>Quantity: {item.quantity}</p>
              </div>

              <div className="flex items-center gap-2">

                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="rounded bg-gray-200 px-3 py-1"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  disabled={item.quantity >= item.stock}
                  className="rounded bg-gray-200 px-3 py-1 disabled:opacity-50"
                >
                  +
                </button>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="rounded bg-red-600 px-3 py-1 text-white"
                >
                  Remove
                </button>

              </div>
            </div>
          ))
        )}

      </div>

      {selectedProduct ? (

        /* INDIVIDUAL PRODUCT DETAILS */
        <div className="rounded-lg border p-6">

          {/* BACK BUTTON */}
          <button
            onClick={() => {
              setSelectedProduct(null)
              setSelectedImage(null)
            }}
            className="mb-6 rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Back to Products
          </button>

          {/* PRODUCT IMAGES AND INFORMATION */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            {/* PRODUCT IMAGES */}
            <div>

              <img
                src={selectedImage || selectedProduct.thumbnail}
                alt={selectedProduct.title}
                className="h-96 w-full rounded-xl border bg-gray-50 object-contain p-4"
              />

              {/* PRODUCT IMAGE THUMBNAILS */}
              <div className="mt-4 flex flex-wrap gap-3">

                {selectedProduct.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={selectedProduct.title}
                    onClick={() => setSelectedImage(image)}
                    className={`h-20 w-20 cursor-pointer rounded-lg border bg-gray-50 p-2 object-contain ${
                      selectedImage === image
                        ? 'border-2 border-black'
                        : 'border-gray-300'
                    }`}
                  />
                ))}

              </div>
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="flex flex-col gap-3">

              <h2 className="text-3xl font-bold text-gray-900">
                {selectedProduct.title}
              </h2>

              <p className="text-base leading-7 text-gray-600">
                {selectedProduct.description}
              </p>

              {/* PRODUCT PRICE */}
              <p className="text-3xl font-bold text-black">
                ${selectedProduct.price}
              </p>

              <p className="text-sm text-red-600">
                {selectedProduct.discountPercentage.toFixed(1)}% OFF
              </p>

              <p className="text-gray-500 line-through">
                ${
                  (
                    selectedProduct.price /
                    (1 - selectedProduct.discountPercentage / 100)
                  ).toFixed(2)
                }
              </p>

              {/* PRODUCT RATING */}
              <div className="flex items-center gap-2">

                <div className="flex text-yellow-500">
                  {'★'.repeat(Math.round(selectedProduct.rating))}
                </div>

                <span className="text-sm text-gray-600">
                  {selectedProduct.rating.toFixed(1)} / 5
                </span>

              </div>

              <p className="text-sm text-gray-500">
                ({selectedProduct.reviews?.length || 0} reviews)
              </p>

              <p>
                Category: {selectedProduct.category}
              </p>

              <p>
                Brand: {selectedProduct.brand || 'Not specified'}
              </p>

              {/* COLOUR SELECTION */}
              <div className="mt-4">

                <h3 className="mb-3 font-semibold">
                  Select Colour: {selectedColor}
                </h3>

                <div className="flex gap-3">

                  <button
                    onClick={() => setSelectedColor('Black')}
                    className={`h-8 w-8 rounded-full border-2 bg-black ${
                      selectedColor === 'Black'
                        ? 'border-gray-500 ring-2 ring-gray-300'
                        : 'border-gray-300'
                    }`}
                    aria-label="Select Black"
                  />

                  <button
                    onClick={() => setSelectedColor('Blue')}
                    className={`h-8 w-8 rounded-full border-2 bg-blue-600 ${
                      selectedColor === 'Blue'
                        ? 'border-gray-500 ring-2 ring-blue-300'
                        : 'border-gray-300'
                    }`}
                    aria-label="Select Blue"
                  />

                  <button
                    onClick={() => setSelectedColor('Red')}
                    className={`h-8 w-8 rounded-full border-2 bg-red-600 ${
                      selectedColor === 'Red'
                        ? 'border-gray-500 ring-2 ring-red-300'
                        : 'border-gray-300'
                    }`}
                    aria-label="Select Red"
                  />

                </div>
              </div>

              {/* SIZE SELECTION */}
              <div className="mt-6">

                <h3 className="mb-3 font-semibold">
                  Select Size: {selectedSize}
                </h3>

                <div className="flex gap-3">

                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 w-10 rounded-lg border ${
                        selectedSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-gray-300 bg-white text-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}

                </div>
              </div>

              {/* STOCK INFORMATION */}
              <p className="mt-3 text-sm font-semibold text-green-600">
                {selectedProduct.stock > 0
                  ? `In Stock (${selectedProduct.stock} available)`
                  : 'Out of Stock'}
              </p>

              {/* QUANTITY SELECTOR */}
              <div className="mt-6 flex items-center gap-4">

                <button
                  onClick={() =>
                    setQuantity((previous) => Math.max(1, previous - 1))
                  }
                  disabled={quantity <= 1}
                  className="rounded-lg border px-4 py-2 disabled:opacity-50"
                >
                  -
                </button>

                <span className="font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((previous) =>
                      Math.min(selectedProduct.stock, previous + 1)
                    )
                  }
                  disabled={quantity >= selectedProduct.stock}
                  className="rounded-lg border px-4 py-2 disabled:opacity-50"
                >
                  +
                </button>

              </div>

              {/* ADD TO CART */}
              <button
                onClick={() => {
                  const existingItem = cartItems.find(
                    (item) => item.id === selectedProduct.id
                  )

                  const currentQuantity = existingItem?.quantity || 0

                  if (
                    currentQuantity + quantity >
                    selectedProduct.stock
                  ) {
                    alert('Not enough stock available!')
                    return
                  }

                  dispatch(
                    addToCart({
                      ...selectedProduct,
                      quantity,
                    })
                  )

                  setQuantity(1)
                }}
                disabled={
                  selectedProduct.stock <= 0 ||
                  quantity > selectedProduct.stock
                }
                className="mt-6 w-full rounded-lg bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
              >
                Add to Cart
              </button>

            </div>

          </div>

{/* PRODUCT DETAILS AND REVIEWS */}
<div className="mt-12 border-t pt-6">

  {/* TAB BUTTONS */}
  <div className="flex gap-8 border-b">

    <button
      onClick={() => setActiveTab('details')}
      className={`pb-3 font-semibold ${
        activeTab === 'details'
          ? 'border-b-2 border-black text-black'
          : 'text-gray-500'
      }`}
    >
      Product Details
    </button>

    <button
      onClick={() => setActiveTab('reviews')}
      className={`pb-3 font-semibold ${
        activeTab === 'reviews'
          ? 'border-b-2 border-black text-black'
          : 'text-gray-500'
      }`}
    >
      Reviews ({selectedProduct.reviews?.length || 0})
    </button>

  </div>

  {/* TAB CONTENT */}
  <div className="mt-6">

    {activeTab === 'details' ? (

      <div>
        <h3 className="mb-3 text-lg font-bold">
          Product Description
        </h3>

        <p className="leading-7 text-gray-600">
          {selectedProduct.description}
        </p>

        <p className="mt-4">
          <strong>Brand:</strong> {selectedProduct.brand || 'Not specified'}
        </p>

        <p className="mt-2">
          <strong>Category:</strong> {selectedProduct.category}
        </p>

      </div>

    ) : (

      <div>
        <h3 className="mb-4 text-lg font-bold">
          Customer Reviews
        </h3>

        {selectedProduct.reviews?.length > 0 ? (

          selectedProduct.reviews.map((review, index) => (
            <div
              key={index}
              className="mb-4 border-b pb-4"
            >
              <p className="font-semibold">
                {review.reviewerName}
              </p>

              <p className="mt-1 text-yellow-500">
                {'★'.repeat(review.rating)}
              </p>

              <p className="mt-2 text-gray-600">
                {review.comment}
              </p>
            </div>
          ))

        ) : (

          <p className="text-gray-500">
            No reviews available for this product.
          </p>

        )}

      </div>

    )}

  </div>

</div>


        </div>

      ) : (

        /* ALL PRODUCTS */
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {data.products.map((product) => (

            <div
              key={product.id}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >

              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-contain"
              />

              <h2 className="text-lg font-semibold">
                {product.title}
              </h2>

              <p className="mt-2 font-bold text-green-600">
                ${product.price}
              </p>

              <p className="mt-2 text-sm text-red-600">
                {product.discountPercentage.toFixed(1)}% OFF
              </p>

              {/* VIEW DETAILS */}
              <button
                onClick={() => {
                  setSelectedProduct(product)
                  setSelectedImage(product.thumbnail)
                  setQuantity(1)
                  setSelectedColor('Black')
                  setSelectedSize('M')
                    setActiveTab('details')
                }}
                className="mt-2 w-full rounded-lg bg-black px-4 py-2 text-white"
              >
                View Details
              </button>

              {/* ADD TO CART */}
              <button
                onClick={() => dispatch(addToCart(product))}
                className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Add to Cart
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default App
