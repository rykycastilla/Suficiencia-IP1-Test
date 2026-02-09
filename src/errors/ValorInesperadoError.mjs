// @ts-check

export class ValorInesperadoError extends Error {

  /**
   * @param { string } propiedad
   * @param { unknown } valor
   * @param { string } condicion
   */
  constructor( propiedad, valor, condicion ) {
    super( `Valor Inesperado: La propiedad ${ propiedad } no soporta el valor ${ valor }. Solo se permite un dato ${ condicion }` )
  }

}
