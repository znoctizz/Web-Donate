import { useState } from "react";
import { ethers } from "ethers";

function WalletConnect() {
  const [address, setAddress] = useState("");

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask belum terpasang");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      setAddress(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Wallet</h3>
      <button onClick={connectWallet}>Connect MetaMask</button>

      {address && (
        <p className="wallet-address">
          Connected: {address}
        </p>
      )}
    </div>
  );
}

export default WalletConnect;
