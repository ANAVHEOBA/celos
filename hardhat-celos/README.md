# Hardhat Celo Project

This project demonstrates deploying smart contracts to Celo Sepolia testnet using Hardhat 3 and viem.

## Project Overview

This example project includes:

- A simple Hardhat configuration file.
- Foundry-compatible Solidity unit tests.
- TypeScript integration tests using [`node:test`](nodejs.org/api/test.html), the new Node.js native test runner, and [`viem`](https://viem.sh/).
- Examples demonstrating how to connect to different types of networks, including locally simulating OP mainnet.

## Usage

### Running Tests

To run all the tests in the project, execute the following command:

```shell
npx hardhat test
```

You can also selectively run the Solidity or `node:test` tests:

```shell
npx hardhat test solidity
npx hardhat test nodejs
```

### Deploy to Celo Sepolia

Set up your environment variables in `.env`:

```
CELO_SEPOLIA_PRIVATE_KEY=your_private_key_here
```

Check your Celo balance:

```shell
npx hardhat run scripts/check-celo-balance.ts --network celo_sepolia
```

Deploy the Greeter contract:

```shell
node scripts/deploy-greeter.ts
```

### Deployed Contract

- **Network:** Celo Sepolia Testnet
- **Chain ID:** 11142220
- **RPC URL:** https://forno.celo-sepolia.celo-testnet.org
- **Contract Address:** [0x114a0b9898a719a114f7ba1068de863b551d9d41](https://sepolia.celoscan.io/address/0x114a0b9898a719a114f7ba1068de863b551d9d41)
- **Transaction:** [0x11fac8d3c596b320960a70ffa4bd1bd0988ff57fa1d595dd771a0abc792579d7](https://sepolia.celoscan.io/tx/0x11fac8d3c596b320960a70ffa4bd1bd0988ff57fa1d595dd771a0abc792579d7)
- **Block:** 17541131
- **Gas Used:** 279857
