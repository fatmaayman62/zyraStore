import { Category_Brand } from "./category_brand"
import { Subcategory } from "./subcategory"

export interface responseCartPostitem {
  status: string
  message: string
  numOfCartItems: number
  cartId: string
  data: Data
}

export interface Data {
  _id: string
  cartOwner: string
  products: Product[]
  createdAt: string
  updatedAt: string
  __v: number
  totalCartPrice: number
}

export interface Product {
  count: number
  _id: string
  product: string|Product2
  price: number
}
export interface Product2 {
  subcategory: Subcategory[]
  _id: string
  title: string
  quantity: number
  imageCover: string
  category: Category_Brand
  brand: Category_Brand
  ratingsAverage: number
  id: string
}
