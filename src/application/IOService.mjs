// @ts-check

/**
 * @import { TextIO } from './TextIO.ts'
 */

/**
 * @implements { TextIO }
 */
export class IOService {

  /** @private @readonly */ textIO

  /**
   * @param { TextIO } textIO
   */
  constructor( textIO ) {
    this.textIO = textIO
  }

  /**
   * @public
   * @param { string } mensaje
   */
  print( mensaje ) {
    this.textIO.print( mensaje )
  }

  /**
   * @public
   * @returns { Promise<string> }
   */
  getLine() {
    return this.textIO.getLine()
  }

  /**
   * @public
   * @param { string } mensaje
   * @returns { Promise<string> }
   */
  prompt( mensaje ) {
    return this.textIO.prompt( mensaje )
  }

  /**
   * @public
   * @param { string } mensaje
   * @returns { Promise<boolean> }
   */
  async ask( mensaje ) {
    const respuestaPositivaList = new Set( [ 'Y', 'y' ] )
    const respuestaNegativaList = new Set( [ 'N', 'n' ] )
    while( true ) {
      const respuesta = await this.textIO.prompt( `${ mensaje } (Y/n)` )
      if( respuestaPositivaList.has( respuesta ) ) { return true }
      if( respuestaNegativaList.has( respuesta ) ) { return false }
    }
  }

}
