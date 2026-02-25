import type { ComputedRef, InjectionKey, Ref } from "vue"

export interface CarouselContext {
  currentIndex: Ref<number>
  itemCount: Ref<number>
  hasNext: ComputedRef<boolean>
  hasPrev: ComputedRef<boolean>
  next: () => void
  prev: () => void
  setItemCount: (count: number) => void
}

export const carouselContextKey: InjectionKey<CarouselContext> = Symbol("carousel")
