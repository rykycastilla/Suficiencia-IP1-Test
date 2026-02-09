// @ts-check

import { ArgumentoFaltanteError } from '../errors/ArgumentoFaltanteError.mjs'

/**
 * @param { string[] } args
 * @param { string[] } nombreArgumentoList
 * @throws { ArgumentoFaltanteError }
 */
export function checkDefinicionArgumental( args, nombreArgumentoList ) {
  for( let i = 0; i < args.length; i++ ) {
    const nombreArgumento = nombreArgumentoList[ i ]
    /** @type { string | undefined } */ const argumento = args[ i ]
    if( argumento === undefined ) { throw new ArgumentoFaltanteError( nombreArgumento ) }
  }
}
