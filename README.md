# Arclune interfaces

The ABI and the contract addresses that [Arclune](https://arclune-apps.vercel.app) uses on Robinhood Chain, as plain JSON
and as typed constants for [viem](https://viem.sh).

Arclune has no contracts of its own besides the token that each Launchpad creator deploys. Everything else is public
infrastructure, and this repository lists where it lives.

## Files

| Path | Contents |
| :--- | :--- |
| `abi/ArcluneToken.json` | The ABI of the Launchpad token. Source in [Arclune-apps/contracts](https://github.com/Arclune-apps/contracts) |
| `deployments/4663.json` | Robinhood Chain mainnet: RPC, explorer and contract addresses |
| `deployments/46630.json` | Robinhood Chain development network |
| `src/index.ts` | The same data as typed constants |
| `examples/read-token.ts` | Reads a token with viem |

## Addresses

The Uniswap v4, Permit2 and Multicall3 addresses are the same on both networks. USDG differs.

| Contract | 4663 | 46630 |
| :--- | :--- | :--- |
| Uniswap v4 `PoolManager` | `0x8366a39CC670B4001A1121B8F6A443A643e40951` | same |
| Universal Router | `0x8876789976dEcBfCbBbe364623C63652db8C0904` | same |
| `V4Quoter` | `0x8Dc178eFB8111BB0973Dd9d722ebeFF267c98F94` | same |
| `PositionManager` | `0x58daec3116aae6D93017bAAea7749052E8a04fA7` | same |
| `StateView` | `0xF3334192D15450CdD385c8B70e03f9A6bD9E673b` | same |
| Permit2 | `0x000000000022D473030F116dDEE9F6B43aC78BA3` | same |
| Multicall3 | `0xcA11bde05977b3631167028862bE2a173976CA11` | same |
| USDG | `0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168` | `0x7e955252e15c84f5768b83c41a71f9eba181802f` |

## Use

```bash
npm ci
npm run typecheck
npm test
npx tsx examples/read-token.ts <token address> 4663
```

```ts
import { arcluneTokenAbi, deployments } from "./src/index.ts";

const { poolManager } = deployments[4663].contracts;
```

`LAUNCH_POOL` holds the pool parameters of every Launchpad token (1% fee, tick spacing 200, no hooks) and `TOKEN_SUPPLY`
its fixed supply.

## Related

| Repository | What it holds |
| :--- | :--- |
| [contracts](https://github.com/Arclune-apps/contracts) | The token source and a script that rebuilds its bytecode |
| [verify](https://github.com/Arclune-apps/verify) | Checks that an address is an Arclune token |
| [api](https://github.com/Arclune-apps/api) | The public read API |

## License

[MIT](LICENSE)
