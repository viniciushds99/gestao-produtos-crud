import type { Category } from "./Category"


export type Product = {
  id: number
  name: string
  description:string
  category: Category
  price: number
  stockQuantity: number
  createdAt: string
  updatedAt: string
}
