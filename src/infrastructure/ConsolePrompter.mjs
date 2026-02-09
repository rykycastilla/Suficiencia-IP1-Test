// @ts-check

/**
 * @import { Interface as Readline } from 'readline/promises'
 */

export class ConsolePrompter {

  /** @private @readonly */ readline

  /**
   * @param { Readline } readline
   */
  constructor( readline ) {
    this.readline = readline
  }

  /**
   * @public
   * @param { string } mensaje
   * @returns { Promise<string> }
   */
  prompt( mensaje ) {
    return this.readline.question( mensaje )
  }

}
