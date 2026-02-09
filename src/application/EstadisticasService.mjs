// @ts-check

/**
 * @import { Datos } from '../domain/Datos.mjs'
 */

export class EstadisticasService {

  /** @private @readonly */ datos

  /**
   * @param { Datos } datos
   */
  constructor( datos ) {
    this.datos = datos
  }

  /**
   * @public
   * @returns { number }
   */
  calcPorcentajeMaterialGastable() {
    const registrosMedicamentos = this.datos.almacenMedicamentos.registroLength
    const registrosMaterialGastable = this.datos.almacenMaterialGastable.registroLength
    return registrosMaterialGastable / ( registrosMedicamentos + registrosMaterialGastable ) * 100
  }

  /**
   * @returns { number }
   */
  get valorAcumulado() {
    return this.datos.almacenMedicamentos.valorAcumulado + this.datos.almacenMaterialGastable.valorAcumulado
  }

  /**
   * @returns { number }
   */
  get recordCantidadDonaciones() {
    const recordMedicamentos = this.datos.almacenMedicamentos.recordCantidadDonaciones
    const recordMaterialGastable = this.datos.almacenMaterialGastable.recordCantidadDonaciones
    return ( recordMedicamentos > recordMaterialGastable ) ? recordMedicamentos : recordMaterialGastable
  }

}
