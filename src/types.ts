export type LayoutId =
  | 'definitivo7dias'
  | 'definitivo'
  | 'classico7dias'
  | 'classico'
  | 'principal'
  | 'setimo'
  | 'livre'

/** Moldura dos layouts clássicos */
export type ClassicoBorderMode = 'combo' | 'navy' | 'gold' | 'off'

export const defaultClassicoBorder: ClassicoBorderMode = 'off'

export type ArtFields = {
  personName: string
  age: string
  birthDate: string
  deathDate: string
  wakeText: string
  burialText: string
  phone: string
  website: string
  /** Texto sob o nome (Missa de 7º Dia) */
  memorialNote: string
  /** Rótulo do card de data (clássicos) */
  celebrationLabel: string
  /** Data da celebração */
  celebrationDate: string
  /** Horário da celebração */
  celebrationTime: string
  /** Rótulo do card de local (clássicos) */
  ceremonyLabel: string
  /** Local da cerimônia */
  ceremonyPlace: string
  /** Mensagem de homenagem (7º dia) — preset ou texto próprio */
  homageText: string
}

export type PhotoTransform = {
  x: number
  y: number
  scale: number
}

export const defaultPhotoTransform: PhotoTransform = {
  x: 0,
  y: 0,
  scale: 1,
}

export type ArtState = ArtFields & {
  photoUrl: string | null
  layoutId: LayoutId
  photoTransform: PhotoTransform
}

export type LayoutOption = {
  id: LayoutId
  name: string
  description: string
}

/** Variação só do Modelo Definitivo de 7 Dias */
export type Definitivo7Modelo = 1 | 2

/** Cor de fundo dos layouts (azul original ou bege) */
export type DefinitivoBg = 'blue' | 'beige'
