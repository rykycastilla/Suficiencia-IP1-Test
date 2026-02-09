// @ts-check

export class ArgumentoFaltanteError extends Error {

  /**
   * @param { string } argumento
   */
  constructor( argumento ) {
    super( `Argumentos Faltante: El argumento ${ argumento } esta indefinido` )
  }

}
