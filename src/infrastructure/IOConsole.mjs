// @ts-check

import { ConsoleLogger } from './ConsoleLogger.mjs'
import { ConsolePrompter } from './ConsolePrompter.mjs'
import { ConsoleReader } from './ConsoleReader.mjs'
import { createInterface } from 'readline/promises'
import { stdin, stdout } from 'process'

/**
 * @import { TextIO } from '../application/TextIO.ts'
 */

/**
 * @implements { TextIO }
 */
export class IOConsole {

  /** @private @readonly */ logger = new ConsoleLogger()
  /** @private @readonly */ reader
  /** @private @readonly */ prompter

  constructor() {
    const readline = createInterface( { input:stdin, output:stdout } )
    this.reader = new ConsoleReader( readline )
    this.prompter = new ConsolePrompter( readline )
  }

  /**
   * @public
   * @param { string } mensaje
   */
  print( mensaje ) {
    this.logger.print( mensaje )
  }

  /**
   * @public
   * @returns { Promise<string> }
   */
  getLine() {
    return this.reader.getLine()
  }

  /**
   * @public
   * @param { string } mensaje
   * @returns { Promise<string> }
   */
  prompt( mensaje ) {
    return this.prompter.prompt( mensaje )
  }

}
