// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import {Test, console} from "forge-std/Test.sol";
import {Greeter} from "../src/Greeter.sol";

contract GreeterTest is Test {
    Greeter public greeter;

    function setUp() public {
        greeter = new Greeter();
    }

    function test_SetAndGetMessage() public {
        string memory message = "Hello, Celo!";
        greeter.setMessage(message);
        assertEq(greeter.getMessage(), message);
    }

    function test_InitialMessageEmpty() public {
        assertEq(greeter.getMessage(), "");
    }
}
