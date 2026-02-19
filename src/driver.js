import { Tree } from "./bst.js";

function generateRandomArr(count, exclusiveMax = 100) {
    let arr = [];
    for (let i = 0; i < count; i++) {
        let value = Math.floor((Math.random() * (exclusiveMax)));
        while (!arr.includes(value)) arr.push(value);
    }
    return arr;
}

const testBST = new Tree( generateRandomArr(15) );
Tree.prettyPrint(testBST.root);
console.log("Tree is Balanced: " + testBST.isBalanced());

console.log("\n\nElements with Level-Order Traversal: ")
testBST.levelOrderForEach((value) => console.log(value));
console.log("\n\nElements with Pre-Order Traversal: ")
testBST.preOrderForEach((value) => console.log(value));
console.log("\n\nElements with In-Order Traversal: ")
testBST.inOrderForEach((value) => console.log(value));
console.log("\n\nElements with Post-Order Traversal: ")
testBST.postOrderForEach((value) => console.log(value));

testBST.insert(102);
console.log("\nTree is Balanced: " + testBST.isBalanced());

testBST.rebalance();
console.log("\nTree is Balanced: " + testBST.isBalanced());

console.log("\n\nElements with Level-Order Traversal: ")
testBST.levelOrderForEach((value) => console.log(value));
console.log("\n\nElements with Pre-Order Traversal: ")
testBST.preOrderForEach((value) => console.log(value));
console.log("\n\nElements with In-Order Traversal: ")
testBST.inOrderForEach((value) => console.log(value));
console.log("\n\nElements with Post-Order Traversal: ")
testBST.postOrderForEach((value) => console.log(value));

console.log("Height of tree: " + testBST.height(102));
console.log("Depth of node 102 (if present): " + testBST.depth(102));
Tree.prettyPrint(testBST.root);