// SPDX-License-Identifier: MIT
pragma solidity ^0.8.23;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Counters} from "@openzeppelin/contracts/utils/Counters.sol";

contract AnonNews is ERC721, ERC721URIStorage {
    using Counters for Counters.Counter;

    struct Post {
        uint256 id;
        address payable author;
        string mediaUrl;
        uint256 votes;
        uint256 timestamp;
    }

    Counters.Counter private postCounts;
    mapping(uint256 => Post) public posts;

    event NewsPosted(uint256 id, address payable author, string mediaUrl, uint256 votes);
    event NewsVoted(uint256 id, address payable author, string mediaUrl, uint256 votes);

    constructor() ERC721("AnonNews", "DAPP") {}

    function postNews(string memory mediaUrl) external {
        require(bytes(mediaUrl).length > 0, "Media url is required");

        uint256 currentCount = postCounts.current();
        _safeMint(msg.sender, currentCount);
        _setTokenURI(currentCount, mediaUrl);

        posts[currentCount] = Post(currentCount, payable(msg.sender), mediaUrl, 0, block.timestamp);
        postCounts.increment();

        emit NewsPosted(currentCount, payable(msg.sender), mediaUrl, 0);
    }

    function voteNews(uint256 id) external payable {
        uint256 currentCount = postCounts.current();
        require(id < currentCount, "Invalid post id");

        Post memory post = posts[id];
        require(post.author != msg.sender, "Cannot vote your own post");

        post.author.transfer(msg.value);
        post.votes += 1;
        posts[id] = post;

        emit NewsVoted(id, post.author, post.mediaUrl, post.votes);
    }

    function getAllNews() external view returns (Post[] memory allPosts) {
        uint256 currentCount = postCounts.current();
        allPosts = new Post[](currentCount);

        for (uint256 i = 0; i < currentCount; i++) {
            allPosts[i] = posts[i];
        }
    }

    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
