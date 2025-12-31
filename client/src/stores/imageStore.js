import { defineStore } from 'pinia'

export const useImageStore = defineStore('image', {
    state: () => ({
        loadedImages: new Set()
    }),
    actions: {
        setImageLoaded(src) {
            this.loadedImages.add(src)
        },
        isImageLoaded(src) {
            return this.loadedImages.has(src)
        }
    }
})