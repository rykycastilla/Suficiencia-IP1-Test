// @ts-check

/**
 * @template T
 */
export class Resolver {

  /** @readonly @type { Promise<T> } */ promise
  resolve = /** @type { ( value:T ) => void } */ ( /** @type { unknown } */ ( undefined ) )

  constructor() {
    this.promise = new Promise( ( resolve ) => {
      this.resolve = resolve
    } )
  }

}
