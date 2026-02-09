// @ts-check

import { checkDefinicionArgumental } from './check_definicion_argumental.mjs'
import { checkNumeroReal } from '../utils/check_numero_real.mjs'
import { TipoDonacionInesperadoError } from '../errors/TipoDonacionInesperadoError.mjs'
import { ValorInesperadoError } from '../errors/ValorInesperadoError.mjs'

/**
 * @import { DonacionesService } from '../application/DonacionesService.mjs'
 */

export class DonacionesController {

  /** @readonly */ static DONACION_MEDICAMENTOS = '1'
  /** @readonly */ static DONACION_MATERIALES_GASTABLES = '2'
  
  /** @private @readonly */ donacionesService

  /**
   * @param { DonacionesService } donacionesService
   */
  constructor( donacionesService ) {
    this.donacionesService = donacionesService
  }

  /**
   * @public
   * @param { string[] } args
   * @returns { string }
   * @throws { ArgumentoFaltanteError | ValorInesperadoError }
   */
  registrarDonacion( args ) {
    const This = /** @type { typeof DonacionesController } */ ( this.constructor )
    const { tipo, cantidad, valor } = This.parseArgumentosRegistroDonacion( args )
    if( tipo === This.DONACION_MEDICAMENTOS ) {
      this.donacionesService.registrarMedicamentos( cantidad, valor )
    }
    else if( tipo === This.DONACION_MATERIALES_GASTABLES ) {
      this.donacionesService.registrarMaterialGastable( cantidad, valor )
    }
    return 'Donacion registrada satisfactoriamente'
  }

  /**
   * @public
   * @returns { string }
   */
  informarEstadisticas() {
    const { valorAcumulado, recordCantidadDonaciones } = this.donacionesService
    const porcentajeMaterialGastable = this.donacionesService.calcPorcentajeMaterialGastable()
    return `El valor acumualdo en donaciones ha sido de ${ valorAcumulado } USD hasta ahora.
    La mayor cantidad de articulos donados en un mismo registro ha sido de ${ recordCantidadDonaciones }.
    El material gastable ha representado un ${ porcentajeMaterialGastable }% con respecto al totoal de donaciones`
  }

  /**
   * @private
   * @param { string } tipo
   * @throws { TipoDonacionInesperadoError }
   */
  static checkTipoDonacion( tipo ) {
    if( ( tipo !== this.DONACION_MEDICAMENTOS ) && ( tipo !== this.DONACION_MATERIALES_GASTABLES ) ) {
      throw new TipoDonacionInesperadoError( tipo )
    }
  }

  /**
   * @private
   * @param { string[] } args
   * @returns { RegistroDonacionArgs }
   * @throws { ArgumentoFaltanteError | TipoDonacionInesperadoError | ValorInesperadoError }
   */
  static parseArgumentosRegistroDonacion( args ) {
    checkDefinicionArgumental( args, [ 'tipo', 'cantidad', 'valor' ] )
    const [ tipo, cantidadCode, valorCode ] = args
    this.checkTipoDonacion( tipo )
    const cantidad = Number( cantidadCode )
    const valor = Number( valorCode )
    if( !checkNumeroReal( cantidad ) ) {
      throw new ValorInesperadoError( 'cantidad', cantidad, 'numerico real' )
    }
    if( !checkNumeroReal( valor ) ) {
      throw new ValorInesperadoError( 'valor', valor, 'numerico real' )
    }
    return { tipo, cantidad, valor }
  }

}

/**
 * @typedef { object } RegistroDonacionArgs
 * @property { string } tipo
 * @property { number } cantidad
 * @property { number } valor
 */
