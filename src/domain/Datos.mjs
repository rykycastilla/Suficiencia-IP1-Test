// @ts-check

import { Almacen } from './Almacen.mjs'

export class Datos {

  #almacenMedicamentos = new Almacen()
  #almacenMaterialGastable = new Almacen()

  /**
   * @public
   */
  limpiar() {
    this.#almacenMedicamentos = new Almacen()
    this.#almacenMaterialGastable = new Almacen()
  }

  /**
   * @returns { Almacen }
   */
  get almacenMedicamentos() {
    return this.#almacenMedicamentos
  }

  /**
   * @returns { Almacen }
   */
  get almacenMaterialGastable() {
    return this.#almacenMaterialGastable
  }

}
