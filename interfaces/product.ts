import { Category_Brand } from "./category_brand"
import { Subcategory } from "./subcategory"

export interface Product {
  count: number
  _id: string
  product: Product2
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