// @ts-check

/**
 * @param { number } num
 * @returns { boolean }
 */
export function checkNumeroReal( num ) {
  return isFinite( num ) && !isNaN( num )
}
