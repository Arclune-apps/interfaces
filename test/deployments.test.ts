import assert from "node:assert/strict";
import { test } from "node:test";
import { getAddress } from "viem";
import { arcluneTokenAbi, deployments, LAUNCH_POOL } from "../src/index.ts";

test("every address is a checksummed address", () => {
  for (const d of Object.values(deployments)) {
    for (const [name, address] of Object.entries(d.contracts)) assert.equal(address, getAddress(address), `${d.chainId} ${name}`);
  }
});

test("the deployment files match their chain ids", () => {
  assert.equal(deployments[4663].chainId, 4663);
  assert.equal(deployments[46630].chainId, 46630);
});

test("the Uniswap v4 and Permit2 addresses are the same on both networks", () => {
  for (const k of ["poolManager", "universalRouter", "quoter", "positionManager", "stateView", "permit2", "multicall3"] as const) {
    assert.equal(deployments[4663].contracts[k], deployments[46630].contracts[k], k);
  }
});

test("USDG differs between the networks", () => {
  assert.notEqual(deployments[4663].contracts.usdg, deployments[46630].contracts.usdg);
});

test("the ABI has the constructor, creator, pair, meta and the launch event", () => {
  const names = arcluneTokenAbi.map((x) => ("name" in x ? x.name : x.type));
  for (const n of ["constructor", "creator", "pair", "meta", "ArcluneLaunch"]) assert.ok(names.includes(n), n);
  assert.equal(LAUNCH_POOL.fee, 10_000);
});
