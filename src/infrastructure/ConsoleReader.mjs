// @ts-check

/**
 * @import { Interface as Readline } from 'readline/promises'
 */

export class ConsoleReader {

  /** @private @readonly */ readline

  /**
   * @param { Readline } readline
   */
  constructor( readline ) {
    this.readline = readline
  }

  /**
   * @public
   * @returns { Promise<string> }
   */
  getLine() {
    return this.readline.question( '' )
  }

}
