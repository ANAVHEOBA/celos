# Celo Smart Contract Deployment

This repository contains examples of deploying smart contracts to Celo Sepolia testnet using both Hardhat and Foundry.

## Projects

### 1. Hardhat Celo (`hardhat-celos/`)

Hardhat 3 project using viem for Ethereum interactions.

**Deployed Greeter Contract:**
- Contract: [0x114a0b9898a719a114f7ba1068de863b551d9d41](https://sepolia.celoscan.io/address/0x114a0b9898a719a114f7ba1068de863b551d9d41)
- Transaction: [0x11fac8d3c596b320960a70ffa4bd1bd0988ff57fa1d595dd771a0abc792579d7](https://sepolia.celoscan.io/tx/0x11fac8d3c596b320960a70ffa4bd1bd0988ff57fa1d595dd771a0abc792579d7)
- Gas Used: 279857

[View Hardhat README](./hardhat-celos/README.md)

### 2. Foundry Celo (`forge-celos/`)

Foundry project for fast, Rust-based smart contract development.

**Deployed Greeter Contract:**
- Contract: [0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1](https://sepolia.celoscan.io/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1)
- Transaction: [0xc6a211eef5ec79ff098594f0f7c0412187f409570a9f4352ce2bd3bd80d45201](https://sepolia.celoscan.io/tx/0xc6a211eef5ec79ff098594f0f7c0412187f409570a9f4352ce2bd3bd80d45201)
- Gas Used: 434485
- Total Cost: 0.010862125000434485 CELO

[View Foundry README](./forge-celos/README.md)

## Network Details

- **Network:** Celo Sepolia Testnet
- **Chain ID:** 11142220
- **RPC URL:** https://forno.celo-sepolia.celo-testnet.org
- **Explorer:** https://sepolia.celoscan.io
- **Currency:** CELO

## Getting Started

1. Get testnet CELO from the [Celo Faucet](https://faucet.celo.org/)
2. Set up your `.env` file in each project:
   ```
   CELO_SEPOLIA_RPC_URL=https://forno.celo-sepolia.celo-testnet.org
   CELO_SEPOLIA_PRIVATE_KEY=your_private_key_here
   ```

## Quick Commands

### Hardhat
```bash
cd hardhat-celos
npm install
npx hardhat run scripts/check-celo-balance.ts --network celo_sepolia
node scripts/deploy-greeter.ts
```

### Foundry
```bash
cd forge-celos
forge build
forge test
forge script script/Greeter.s.sol:GreeterScript --rpc-url celo_sepolia --broadcast
```

## Resources

- [Celo Documentation](https://docs.celo.org/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [Foundry Book](https://book.getfoundry.sh/)
