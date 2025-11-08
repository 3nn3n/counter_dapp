// Here we export some useful types and functions for interacting with the Anchor program.
import CounterdappIDL from '../target/idl/counterdapp.json'

// Re-export the generated IDL and type
export { CounterdappIDL }

export * from './client/js'
