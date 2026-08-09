import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import { isFirebaseConfigured, storage } from './firebase.config'

export const storageService = {
  /**
   * Uploads a file and returns its public download URL. Path should
   * be unique per file (callers typically prefix with a timestamp) to
   * avoid overwriting a previous upload of the same filename.
   */
  async uploadFile(path: string, file: File): Promise<string> {
    if (!isFirebaseConfigured) throw new Error('Firebase Storage is not configured')
    const fileRef = ref(storage, path)
    await uploadBytes(fileRef, file)
    return getDownloadURL(fileRef)
  },

  async uploadProductImage(shopId: string, productId: string, file: File): Promise<string> {
    const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
    const path = `shops/${shopId}/products/${productId}/${Date.now()}-${safeName}`
    return this.uploadFile(path, file)
  },

  async uploadShopAsset(shopId: string, kind: 'logo' | 'banner', file: File): Promise<string> {
    const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_')
    const path = `shops/${shopId}/${kind}/${Date.now()}-${safeName}`
    return this.uploadFile(path, file)
  },
}
