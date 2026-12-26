export const TOTAL_NUMBERS = 365
/** 1 + 2 + … + 365 = 66,795 */
export const TARGET = (TOTAL_NUMBERS * (TOTAL_NUMBERS + 1)) / 2
export const NUMBERS = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1)
