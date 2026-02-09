// @ts-check

import { DonacionesController } from './infrastructure/DonacionesController.mjs'
import { DonacionesService } from './application/DonacionesService.mjs'
import { getIOConsoleService } from './infrastructure/get_io_console_service.mjs'
import { LifeCycleController } from './infrastructure/LifeCycleController.mjs'

/**
 * @import { IOService } from './application/IOService.mjs'
 */

async function main() {
  const donacionesService = new DonacionesService()
  const donacionesController = new DonacionesController( donacionesService )
  const ioService = getIOConsoleService()
  const lifeCycleController = new LifeCycleController( donacionesService, ioService )
  while( true ) {
    await procesarInstruccion( ioService, donacionesController, lifeCycleController )
  }
}

/**
 * @param { IOService } ioService
 * @param { () => void } ejecuta
 * @param { () => void } callback
 */
function validar( ioService, ejecuta, callback ) {
  try {
    ejecuta()
    callback()
  }
  catch ( error ) {
    if( error instanceof Error ) { ioService.print( `Error: ${ error.message }` ) }
  }
}

const Instrucciones = {
  REGISTRAR: 'registrar',
  ESTADISTICAS: 'estadisticas',
  REINICIAR: 'reiniciar',
  SALIR: 'salir',
}

/**
 * @param { IOService } ioService
 * @param { DonacionesController } donacionesController
 * @param { LifeCycleController } lifeCycleController
 */
async function procesarInstruccion( ioService, donacionesController, lifeCycleController ) {
  const comando = await ioService.getLine()
  const instruccionList = comando.split( ' ' )
  const [ instruccion, ...args ] = instruccionList 
  if( instruccion === Instrucciones.REGISTRAR ) {
    validar( ioService, () => {
      donacionesController.registrarDonacion( args )
    }, () => {
      ioService.print( 'Donacion Registrada' )
    } )
  }
  else if( instruccion === Instrucciones.ESTADISTICAS ) {
    /** @type { string | undefined } */ let informe
    validar( ioService, () => {
      informe = donacionesController.informarEstadisticas()
    }, () => {
      if( informe !== undefined ) { ioService.print( informe ) }
    } )
  }
  else if( instruccion === Instrucciones.REINICIAR ) {
    await lifeCycleController.reinciar()
  }
  else if( instruccion === Instrucciones.SALIR ) {
    await lifeCycleController.salir()
  }
  else {
    ioService.print( `La instruccion ${ instruccion } no existe` )
  }
}

main()
