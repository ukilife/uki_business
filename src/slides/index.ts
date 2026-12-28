import type { ComponentType } from 'react'
import { Slide1, Slide2, Slide3, Slide4, Slide5, Slide6 } from './part1'
import { Slide7, Slide8, Slide9, Slide10, Slide11 } from './part2'
import { Slide12, Slide13, Slide14, Slide15 } from './part3'

export { SLIDES, SECTIONS, SESSION_MINUTES } from './meta'

export const SLIDE_COMPONENTS: ComponentType[] = [
  Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10, Slide11, Slide12, Slide13, Slide14, Slide15,
]
