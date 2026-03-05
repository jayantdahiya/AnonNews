// SPDX-License-Identifier: MIT
pragma solidity ^0.8.23;

import {Test} from "forge-std/Test.sol";
import {AnonNews} from "../src/AnonNews.sol";

contract AnonNewsTest is Test {
    AnonNews internal anonNews;

    address internal user1;
    address internal user2;

    string internal constant MEDIA_URL = "ipfs://news-1";
    string internal constant MEDIA_URL_2 = "ipfs://news-2";

    function setUp() public {
        anonNews = new AnonNews();

        user1 = makeAddr("user1");
        user2 = makeAddr("user2");

        vm.deal(user1, 10 ether);
        vm.deal(user2, 10 ether);
    }

    function testDeploymentNameAndSymbol() public view {
        assertEq(anonNews.name(), "AnonNews");
        assertEq(anonNews.symbol(), "DAPP");
    }

    function testPostNewsStoresPost() public {
        vm.prank(user1);
        anonNews.postNews(MEDIA_URL);

        (uint256 id, address author, string memory mediaUrl, uint256 votes, uint256 timestamp) = anonNews.posts(0);

        assertEq(id, 0);
        assertEq(author, user1);
        assertEq(mediaUrl, MEDIA_URL);
        assertEq(votes, 0);
        assertGt(timestamp, 0);
    }

    function testPostNewsRevertsWhenMediaUrlMissing() public {
        vm.prank(user1);
        vm.expectRevert(bytes("Media url is required"));
        anonNews.postNews("");
    }

    function testVoteNewsTransfersEthAndUpdatesVoteCount() public {
        vm.prank(user1);
        anonNews.postNews(MEDIA_URL);

        uint256 beforeAuthorBalance = user1.balance;

        vm.prank(user2);
        anonNews.voteNews{value: 1 ether}(0);

        (, , , uint256 votes, ) = anonNews.posts(0);

        assertEq(votes, 1);
        assertEq(user1.balance, beforeAuthorBalance + 1 ether);
    }

    function testVoteNewsRevertsForInvalidPostId() public {
        vm.prank(user1);
        anonNews.postNews(MEDIA_URL);

        vm.prank(user2);
        vm.expectRevert(bytes("Invalid post id"));
        anonNews.voteNews(1);
    }

    function testVoteNewsRevertsWhenAuthorVotesOwnPost() public {
        vm.prank(user1);
        anonNews.postNews(MEDIA_URL);

        vm.prank(user1);
        vm.expectRevert(bytes("Cannot vote your own post"));
        anonNews.voteNews(0);
    }

    function testGetAllNewsReturnsEveryInsertedPost() public {
        vm.prank(user1);
        anonNews.postNews(MEDIA_URL);

        vm.prank(user2);
        anonNews.postNews(MEDIA_URL_2);

        AnonNews.Post[] memory allPosts = anonNews.getAllNews();

        assertEq(allPosts.length, 2);
        assertEq(allPosts[0].author, user1);
        assertEq(allPosts[0].mediaUrl, MEDIA_URL);
        assertEq(allPosts[1].author, user2);
        assertEq(allPosts[1].mediaUrl, MEDIA_URL_2);
    }
}
