// @ts-check

import { Registro } from './Registro.mjs'
import { ValorInesperadoError } from '../errors/ValorInesperadoError.mjs'

export class Almacen {

  /** @private @readonly @type { Registro[] } */ registroList = []
  #valorAcumulado = 0
  #recordCantidadDonaciones = 0

  /**
   * @public
   * @param { number } cantidad
   * @param { number } valor
   * @throws { ValorInesperadoError }
   */
  registrar( cantidad, valor ) {
    if( !( cantidad > 0 ) ) { throw new ValorInesperadoError( 'cantidad', cantidad, 'numerico mayor que 0' ) }
    if( !( valor >= 0 ) ) { throw new ValorInesperadoError( 'valor', valor, 'numerico positivo' ) }
    const registro = new Registro( cantidad, valor )
    this.registroList.push( registro )
    this.#valorAcumulado += valor
    this.decidirRecordCantidadDonaciones( cantidad )
  }

  /**
   * @private
   * @param { number } cantidad
   */
  decidirRecordCantidadDonaciones( cantidad ) {
    if( cantidad > this.#recordCantidadDonaciones ) { return }
    this.#recordCantidadDonaciones = cantidad
  }

  /**
   * @returns { number }
   */
  get valorAcumulado() {
    return this.#valorAcumulado
  }

  /**
   * @returns { number }
   */
  get recordCantidadDonaciones() {
    return this.#recordCantidadDonaciones
  }

  /**
   * @returns { number }
   */
  get registroLength() {
    return this.registroList.length
  }

}
