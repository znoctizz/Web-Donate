import { useEffect, useState } from "react";
import { ethers } from "ethers";

function BalanceDisplay() {
  const [balance, setBalance] = useState("");

  useEffect(() => {
    const getBalance = async () => {
      if (!window.ethereum) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const bal = await provider.getBalance(signer.address);

      setBalance(ethers.formatEther(bal));
    };

    getBalance();
  }, []);

  return (
    <div>
      <h3>Balance</h3>
      <p>{balance ? `${balance} ETH` : "-"}</p>
    </div>
  );
}

export default BalanceDisplay;
