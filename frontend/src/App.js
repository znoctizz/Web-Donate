import "./App.css";
import WalletConnect from "./components/WalletConnect";
import BalanceDisplay from "./components/BalanceDisplay";
import TransactionList from "./components/TransactionList";
import Donate from "./components/Donate";

function App() {
  return (
    <div className="app">
      <h2>Web3 DApp UAS</h2>

      <div className="card">
        <WalletConnect />
      </div>

      <div className="card">
        <BalanceDisplay />
      </div>

      <div className="card">
        <TransactionList />
      </div>

      <div className="card">
        <Donate />
      </div>
    </div>
  );
}

export default App;
