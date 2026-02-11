import { ethers } from "ethers";
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables

async function main() {
  // Get the provider from Hardhat
  const provider = new ethers.JsonRpcProvider("https://forno.celo-sepolia.celo-testnet.org"); // Updated RPC URL

  // Get the private key from environment
  const privateKey = process.env.CELO_SEPOLIA_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("Missing CELO_SEPOLIA_PRIVATE_KEY environment variable");
  }

  // Create a wallet with the private key
  const wallet = new ethers.Wallet(privateKey, provider);

  // Get the address of the wallet
  const address = await wallet.getAddress();

  // Get the balance of the wallet on the Celo Sepolia network
  const celoBalance = await provider.getBalance(address);

  console.log(`Celo Sepolia Address: ${address}`);
  console.log(`Celo Balance: ${ethers.formatEther(celoBalance)} CELO`);

  // Also get the transaction count
  const txCount = await provider.getTransactionCount(address);
  console.log(`Transaction Count: ${txCount}`);
}

// Run the main function
main().catch((error) => {
  console.error("Error checking Celo balance:", error);
  process.exitCode = 1;
});