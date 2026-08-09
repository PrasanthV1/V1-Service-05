import { collection, doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '@services/firebase'
import type { Category } from '@types'

const CATEGORIES_COLLECTION = 'categories'

export const categoriesRepository = {
  async getById(categoryId: string): Promise<Category | null> {
    const snap = await getDoc(doc(db, CATEGORIES_COLLECTION, categoryId))
    return snap.exists() ? (snap.data() as Category) : null
  },

  async getTopLevelCategories(): Promise<Category[]> {
    const q = query(collection(db, CATEGORIES_COLLECTION), orderBy('name'))
    const snapshot = await getDocs(q)
    return snapshot.docs
      .map((doc) => doc.data() as Category)
      .filter((category) => !category.parentCategoryId)
  },
}
