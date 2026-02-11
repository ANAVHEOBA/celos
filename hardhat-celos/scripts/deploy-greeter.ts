import { createPublicClient, createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { celoAlfajores } from "viem/chains";
import dotenv from "dotenv";
import { readFileSync } from "fs";

dotenv.config();

// Define Celo Sepolia chain
const celoSepolia = {
  id: 11142220,
  name: "Celo Sepolia Testnet",
  network: "celo-sepolia",
  nativeCurrency: {
    decimals: 18,
    name: "CELO",
    symbol: "CELO",
  },
  rpcUrls: {
    default: {
      http: ["https://forno.celo-sepolia.celo-testnet.org"],
    },
    public: {
      http: ["https://forno.celo-sepolia.celo-testnet.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "CeloScan",
      url: "https://sepolia.celoscan.io",
    },
  },
  testnet: true,
};

async function main() {
  console.log("Deploying Greeter contract to Celo Sepolia...");

  const privateKey = process.env.CELO_SEPOLIA_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error("Missing CELO_SEPOLIA_PRIVATE_KEY environment variable");
  }

  const account = privateKeyToAccount(`0x${privateKey.replace("0x", "")}`);

  const publicClient = createPublicClient({
    chain: celoSepolia,
    transport: http(),
  });

  const walletClient = createWalletClient({
    account,
    chain: celoSepolia,
    transport: http(),
  });

  console.log("Deploying from address:", account.address);

  // Read the compiled contract
  const artifact = JSON.parse(
    readFileSync(
      "./artifacts/contracts/Greeter.sol/Greeter.json",
      "utf-8"
    )
  );

  // Deploy the contract
  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode as `0x${string}`,
    account,
  });

  console.log("Deployment transaction hash:", hash);
  console.log("Waiting for confirmation...");

  const receipt = await publicClient.waitForTransactionReceipt({ hash });

  console.log(`Greeter contract deployed to ${receipt.contractAddress}`);
  console.log(`Block number: ${receipt.blockNumber}`);
  console.log(`Gas used: ${receipt.gasUsed}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});