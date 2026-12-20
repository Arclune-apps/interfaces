import type { Address } from "viem";
import tokenAbi from "../abi/ArcluneToken.json";
import mainnet from "../deployments/4663.json";
import development from "../deployments/46630.json";

export type ContractName = "poolManager" | "universalRouter" | "quoter" | "positionManager" | "stateView" | "permit2" | "multicall3" | "usdg";

export type Deployment = {
  chainId: number;
  name: string;
  rpc: string;
  explorer: string;
  contracts: Record<ContractName, Address>;
};

/** The ArcluneToken ABI: ERC-20 plus `creator`, `pair`, `meta` and the `ArcluneLaunch` event. */
export const arcluneTokenAbi = tokenAbi;

/** Robinhood Chain mainnet. */
export const robinhoodMainnet = mainnet as Deployment;
/** Robinhood Chain development network. */
export const robinhoodDevelopment = development as Deployment;

export const deployments: Record<4663 | 46630, Deployment> = { 4663: robinhoodMainnet, 46630: robinhoodDevelopment };

/** Uniswap v4 launch pool of every ArcluneToken: 1% fee, tick spacing 200, no hooks. */
export const LAUNCH_POOL = { fee: 10_000, tickSpacing: 200, hooks: "0x0000000000000000000000000000000000000000" } as const;

/** Total supply of every ArcluneToken: 1,000,000,000 with 18 decimals. */
export const TOKEN_SUPPLY = 1_000_000_000n * 10n ** 18n;
