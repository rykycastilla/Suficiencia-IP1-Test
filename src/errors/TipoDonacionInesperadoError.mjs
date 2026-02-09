// @ts-check

export class TipoDonacionInesperadoError extends Error {

  /**
   * @param { string } tipo
   */
  constructor( tipo ) {
    super( `Tipo de Donacion Inesperado: ${ tipo }. Consulte la documentacion del programa para ver los tipos disponibles` )
  }

}
