# Foundry Celo Project

Deploying smart contracts to Celo Sepolia testnet using Foundry.

## Setup

Set up your environment variables in `.env`:

```
CELO_SEPOLIA_RPC_URL=https://forno.celo-sepolia.celo-testnet.org
CELO_SEPOLIA_PRIVATE_KEY=your_private_key_here
```

## Usage

### Build

```shell
forge build
```

### Test

```shell
forge test
```

### Deploy to Celo Sepolia

Deploy the Greeter contract:

```shell
forge script script/Greeter.s.sol:GreeterScript --rpc-url celo_sepolia --broadcast -vvvv
```

### Deployed Contract

- **Network:** Celo Sepolia Testnet
- **Chain ID:** 11142220
- **RPC URL:** https://forno.celo-sepolia.celo-testnet.org
- **Contract Address:** [0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1](https://sepolia.celoscan.io/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1)
- **Transaction:** [0xc6a211eef5ec79ff098594f0f7c0412187f409570a9f4352ce2bd3bd80d45201](https://sepolia.celoscan.io/tx/0xc6a211eef5ec79ff098594f0f7c0412187f409570a9f4352ce2bd3bd80d45201)
- **Block:** 17541431
- **Gas Used:** 434485
- **Gas Price:** 25 gwei
- **Total Cost:** 0.010862125000434485 CELO

## Foundry Documentation

https://book.getfoundry.sh/
