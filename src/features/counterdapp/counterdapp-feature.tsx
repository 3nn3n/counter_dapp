import { useSolana } from '@/components/solana/use-solana'
import { WalletDropdown } from '@/components/wallet-dropdown'
import { AppHero } from '@/components/app-hero'
import { CounterdappUiProgramExplorerLink } from './ui/counterdapp-ui-program-explorer-link'
import { CounterdappUiCreate } from './ui/counterdapp-ui-create'
import { CounterdappUiProgram } from '@/features/counterdapp/ui/counterdapp-ui-program'

export default function CounterdappFeature() {
  const { account } = useSolana()

  if (!account) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="hero py-[64px]">
          <div className="hero-content text-center">
            <WalletDropdown />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AppHero title="Counterdapp" subtitle={'Run the program by clicking the "Run program" button.'}>
        <p className="mb-6">
          <CounterdappUiProgramExplorerLink />
        </p>
        <CounterdappUiCreate account={account} />
      </AppHero>
      <CounterdappUiProgram />
    </div>
  )
}
