export const BUTTONS_VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  DANGER: 'danger',
} as const

export type ButtonVariant = (typeof BUTTONS_VARIANTS)[keyof typeof BUTTONS_VARIANTS]

export const baseStyles =
  "relative inline-block px-4 py-2 font-['Minecraftia'] text-white transition-all active:translate-y-[1px]"
export const variantStyles = {
  [BUTTONS_VARIANTS.PRIMARY]:
    'bg-[#8B8B8B] border-2 border-black shadow-mc-button hover:bg-mc-button-hover',
  [BUTTONS_VARIANTS.SECONDARY]:
    'bg-mc-green-dark border-2 border-black shadow-mc-button hover:brightness-110',
  [BUTTONS_VARIANTS.DANGER]:
    'bg-red-600 border-2 border-black shadow-mc-button hover:bg-red-500',
}
