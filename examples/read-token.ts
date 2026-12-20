// Read an ArcluneToken: npx tsx examples/read-token.ts <token address> [4663|46630]
import { createPublicClient, getAddress, http } from "viem";
import { arcluneTokenAbi, deployments } from "../src/index.ts";

const [address, chain = "4663"] = process.argv.slice(2);
const deployment = deployments[Number(chain) as 4663 | 46630];
if (!address || !deployment) {
  console.error("usage: tsx examples/read-token.ts <token address> [4663|46630]");
  process.exit(2);
}

const client = createPublicClient({ transport: http(deployment.rpc) });
const token = { address: getAddress(address), abi: arcluneTokenAbi } as const;
const [name, symbol, creator, pair, meta, supply] = await Promise.all([
  client.readContract({ ...token, functionName: "name" }),
  client.readContract({ ...token, functionName: "symbol" }),
  client.readContract({ ...token, functionName: "creator" }),
  client.readContract({ ...token, functionName: "pair" }),
  client.readContract({ ...token, functionName: "meta" }),
  client.readContract({ ...token, functionName: "totalSupply" }),
]);
console.log({ network: deployment.name, name, symbol, creator, pair, meta, totalSupply: (supply as bigint).toString() });
