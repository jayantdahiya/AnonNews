// SPDX-License-Identifier: MIT
pragma solidity ^0.8.23;

import {Script} from "forge-std/Script.sol";
import {console2} from "forge-std/console2.sol";
import {AnonNews} from "../src/AnonNews.sol";

contract DeployScript is Script {
    function run() external returns (AnonNews deployed) {
        uint256 deployerKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(deployerKey);
        deployed = new AnonNews();
        vm.stopBroadcast();

        console2.log("Deployed AnonNews at:", address(deployed));
        console2.log("Deployed by:", vm.addr(deployerKey));
        console2.log(
            "Run manifest generation:",
            block.chainid == 84532 ? "pnpm manifest:base-sepolia" : "pnpm manifest:base"
        );
    }
}
