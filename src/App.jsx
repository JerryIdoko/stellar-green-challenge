import { 
  StellarWalletsKit, 
  WalletNetwork, 
  ALLOWED_WALLETS 
} from '@creit.tech/stellar-wallets-kit';
import { 
  SorobanRpc, 
  Contract, 
  TransactionBuilder, 
  nativeToScVal,
  xdr,
  TimeoutInfinite
} from '@stellar/stellar-sdk';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import LiveActivityFeed from './components/LiveActivityFeed';
import { RPC_URL, STAKING_CONTRACT_ID, NETWORK_PASSPHRASE } from './constants';

const server = new SorobanRpc.Server(RPC_URL);

// Initialize the StellarWalletsKit
const kit = new StellarWalletsKit({
  network: WalletNetwork.TESTNET,
  allowedWallets: [
    ALLOWED_WALLETS.FREIGHTER,
    ALLOWED_WALLETS.XBULL,
    ALLOWED_WALLETS.ALBEDO,
  ],
});

function App() {
  const [address, setAddress] = useState('');

  // Handle Wallet Connection
  const handleConnect = async () => {
    try {
      await kit.openModal({
        onWalletSelected: async (option) => {
          kit.setWallet(option.id);
          const { address } = await kit.getAddress();
          setAddress(address);
        },
      });
    } catch (error) {
      console.error('Connection failed:', error);
    }
  };

  // Handle Staking
  const handleStake = async (amount) => {
    if (!address) return alert('Connect wallet');
    
    try {
      const contract = new Contract(STAKING_CONTRACT_ID);
      const tx = new TransactionBuilder(await server.getAccount(address), {
        fee: '1000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          contract.call(
            'deposit',
            nativeToScVal(address, { type: 'address' }),
            nativeToScVal(BigInt(amount * 10000000), { type: 'i128' })
          )
        )
        .setTimeout(TimeoutInfinite)
        .build();

      const { result } = await kit.signTransaction(tx.toXDR());
      const response = await server.sendTransaction(TransactionBuilder.fromXDR(result, NETWORK_PASSPHRASE));
      
      alert(response.status === 'PENDING' ? 'Stake Submitted!' : 'Stake Failed');
    } catch (error) {
      console.error(error);
      alert('Error staking: ' + error.message);
    }
  };

  // Handle Unstaking
  const handleUnstake = async () => {
    if (!address) return alert('Connect wallet');

    try {
      const contract = new Contract(STAKING_CONTRACT_ID);
      const tx = new TransactionBuilder(await server.getAccount(address), {
        fee: '1000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          contract.call('unstake', nativeToScVal(address, { type: 'address' }))
        )
        .setTimeout(TimeoutInfinite)
        .build();

      const { result } = await kit.signTransaction(tx.toXDR());
      await server.sendTransaction(TransactionBuilder.fromXDR(result, NETWORK_PASSPHRASE));
      alert('Unstake Submitted!');
    } catch (error) {
      console.error(error);
      alert('Error unstaking');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-secondary/10 blur-[120px] rounded-full -z-10" />

      <Navbar address={address} onConnect={handleConnect} />
      
      <main className="relative z-10">
        <Dashboard onStake={handleStake} onUnstake={handleUnstake} />
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <LiveActivityFeed />
        </div>
      </main>

      {/* Footer / Info Section */}
      <footer className="max-w-7xl mx-auto px-6 py-10 text-center text-white/20 text-sm border-t border-white/5">
        &copy; 2026 StellarStaking Protocol. Built for Level 4 Soroban Challenge.
      </footer>
    </div>
  );
}

export default App;
