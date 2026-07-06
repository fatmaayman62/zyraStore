import { Data } from "./data"

export interface Root {
  status: string
  numOfCartItems: number
  cartId: string
  data: Data
}