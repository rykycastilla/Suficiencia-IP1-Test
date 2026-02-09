// @ts-check

/**
 * @import { DonacionesService } from '../application/DonacionesService.mjs'
 * @import { IOService } from '../application/IOService.mjs'
 */

export class LifeCycleController {

  /** @private @readonly */ donacionesService
  /** @private @readonly */ ioService

  /**
   * @param { DonacionesService } donacionesService
   * @param { IOService } ioService
   */
  constructor( donacionesService, ioService ) {
    this.donacionesService = donacionesService
    this.ioService = ioService
  }

  /**
   * @public
   */
  async reinciar() {
    const reinicaSistema = await this.ioService.ask( 'Esta seguro de que desea reinicar los datos?' )
    if( reinicaSistema ) { this.donacionesService.reiniciar() }
  }

  /**
   * @public
   */
  async salir() {
    const quitarSistema = await this.ioService.ask( 'Esta seguro de que desea salir del sistema?' )
    if( quitarSistema ) { process.exit() }
  }

}
