import "@nomicfoundation/hardhat-foundry";
import "@nomiclabs/hardhat-ethers";
import "@typechain/hardhat";
import "hardhat-deploy";
import { HardhatUserConfig } from "hardhat/config";
import "dotenv/config";

const {
  ETHERSCAN_API_KEY = "TEST1234TEST1234TEST1234TEST1234TE",
  MNEMONIC = "govern merry manual oil detail fit pair boat possible pitch icon donkey",
  SOLIDITY_VERSION = "0.8.20",
} = process.env;

const accounts = {
  count: 15,
  mnemonic: MNEMONIC,
};

const config: HardhatUserConfig = {
  verify: {
    etherscan: {
      apiKey: ETHERSCAN_API_KEY,
    },
  },
  solidity: {
    version: SOLIDITY_VERSION,
    settings: {
      metadata: {
        bytecodeHash: "none",
      },
      optimizer: {
        enabled: true,
        runs: 800,
      },
    },
  },
  typechain: {
    target: "ethers-v5",
    outDir: "typechain",
  },
  networks: {
    hardhat: {
      accounts,
      tags: ["local", "test"],
    },
    polygon: {
      url: "https://polygon-rpc.com",
      chainId: 137,
      accounts,
      tags: ["mainnet", "production"],
    },
    "polygon-amoy": {
      url: "https://rpc-amoy.polygon.technology",
      chainId: 80002,
      accounts,
      tags: ["staging", "testnet"],
      gasPrice: 35_000_000_000,
      verify: {
        etherscan: {
          apiUrl: "https://api-amoy.polygonscan.com",
        },
      },
    },
  },
  namedAccounts: {
    deployer: {
      default: 0,
    },
    test: {
      default: 1,
    },
  },
};

export default config;
