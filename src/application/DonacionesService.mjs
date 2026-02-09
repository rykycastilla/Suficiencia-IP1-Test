// @ts-check

import { Datos } from '../domain/Datos.mjs'
import { EstadisticasService } from './EstadisticasService.mjs'

export class DonacionesService {

  /** @private @readonly */ datos
  /** @private @readonly */ estadisticasService

  constructor() {
    const datos = new Datos()
    this.datos = datos
    this.estadisticasService = new EstadisticasService( datos )
  }

  /**
   * @public
   */
  reiniciar() {
    this.datos.limpiar()
  }

  /**
   * @public
   * @param { number } cantidad
   * @param { number } valor
   * @throws { ValorInesperadoError }
   */
  registrarMedicamentos( cantidad, valor ) {
    this.datos.almacenMedicamentos.registrar( cantidad, valor )
  }

  /**
   * @public
   * @param { number } cantidad
   * @param { number } valor
   * @throws { ValorInesperadoError }
   */
  registrarMaterialGastable( cantidad, valor ) {
    this.datos.almacenMaterialGastable.registrar( cantidad, valor )
  }

  /**
   * @public
   * @returns { number }
   */
  calcPorcentajeMaterialGastable() {
    return this.estadisticasService.calcPorcentajeMaterialGastable()
  }

  /**
   * @returns { number }
   */
  get valorAcumulado() {
    return this.estadisticasService.valorAcumulado
  }

  /**
   * @returns { number }
   */
  get recordCantidadDonaciones() {
    return this.estadisticasService.recordCantidadDonaciones
  }

}
