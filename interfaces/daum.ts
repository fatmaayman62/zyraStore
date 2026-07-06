import { Category_Brand } from "./category_brand"
import { Subcategory } from "./subcategory"

export interface Daum extends BaseDaum {
  priceAfterDiscount?: number
  availableColors?:[]
}
export interface BaseDaum{
  sold?: number
  images: string[]
  subcategory: Subcategory[]
  ratingsQuantity: number
  _id: string
  title: string
  slug: string
  description: string
  quantity: number
  price: number
  imageCover: string
  category: Category_Brand
  brand: Category_Brand
  ratingsAverage: number
  createdAt: string
  updatedAt: string
  id: string

}