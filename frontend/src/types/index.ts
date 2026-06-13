export type PatternType = 'spiral' | 'fractal' | 'wave' | 'circles' | 'voronoi' | 'noise'

export interface PatternSuggestion {
  iterations: number
  scale: number
  strokeWidth: number
  opacity: number
}

export interface PatternInfo {
  type: PatternType
  label: string
  emoji: string
  description: string
  features: string[]
  suggestion: PatternSuggestion
  previewFocus: string[]
  useCases: string[]
}

export interface DesignParams {
  pattern: PatternType
  seed: number
  iterations: number
  scale: number
  rotation: number
  strokeWidth: number
  opacity: number
  bgColor: string
  palette: string[]
  width: number
  height: number
}

export interface ColorTheme {
  id: string
  name: string
  colors: string[]
}
