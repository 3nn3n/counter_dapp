import { COUNTERDAPP_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function CounterdappUiProgramExplorerLink() {
  return <AppExplorerLink address={COUNTERDAPP_PROGRAM_ADDRESS} label={ellipsify(COUNTERDAPP_PROGRAM_ADDRESS)} />
}
