// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Script, console} from "forge-std/Script.sol";
import {Greeter} from "../src/Greeter.sol";

contract GreeterScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("CELO_SEPOLIA_PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        Greeter greeter = new Greeter();
        
        vm.stopBroadcast();
        
        // Log the deployed contract address
        console.log("Greeter deployed to:", address(greeter));
    }
}
