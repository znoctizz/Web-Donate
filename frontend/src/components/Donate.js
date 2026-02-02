import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "../contract";

function Donate() {
  const donate = async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      ABI,
      signer
    );

    await contract.donate({
      value: ethers.parseEther("0.01"),
    });

    alert("Donation success");
  };

  return (
    <div>
      <h3>Donate</h3>
      <button onClick={donate}>Donate 0.01 ETH</button>
    </div>
  );
}

export default Donate;
