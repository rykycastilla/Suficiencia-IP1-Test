// @ts-check

import { IOConsole } from './IOConsole.mjs'
import { IOService } from '../application/IOService.mjs'

/** @type { IOService | undefined } */ let ioService

/**
 * @returns { IOService }
 */
export function getIOConsoleService() {
  if( ioService === undefined ) {
    const console = new IOConsole()
    ioService = new IOService( console )
  }
  return ioService
}
