export interface TextIO {
  print( mensaje:string ): void
  getLine(): Promise<string>
  prompt( mensaje:string ): Promise<string>
}
