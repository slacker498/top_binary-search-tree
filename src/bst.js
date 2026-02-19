class Node {
    constructor(data = null, left = null, right = null) {
        this.data = data;
        this.left = left;
        this.right = right;
    }
}

class Tree {
    constructor(array) {
        this.root = this.#buildTree(array);
    }

    #buildTreeRecur(array, start, end) {
        if (start > end) return null;

        let mid = start + Math.floor( (end - start) / 2);
        let root = new Node(array[mid]);
        root.left = this.#buildTreeRecur(array, start, mid - 1);
        root.right = this.#buildTreeRecur(array, mid + 1, end);

        return root;
    }

    #buildTree(array) {
        array.sort((a, b) => a - b); // currently only for an array of numbers
        let sorted = [];
        for (let o of array) {
            if (!sorted.includes(o)) sorted.push(o);
        }
        return this.#buildTreeRecur(sorted, 0, sorted.length - 1)
    }

    static prettyPrint = (node, prefix = '', isLeft = true) => {
        if (node === null || node === undefined) {
            return;
        }

        Tree.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
        Tree.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    includes(value, root = this.root) {
        if (!root) return false;
        if (root.data === value) return true;

        let isPresent = {bool: false};
        this.levelOrderForEach( (val) => {
            if (val == value) {
                isPresent.bool = true;
                return;
            }
        });
        return isPresent.bool;        
    }

    insert(value, root = this.root) {
        if (!(this.includes(value))) {
            if (root === null) return new Node(value);

            if (value < root.data) root.left = this.insert(value, root.left);
            else root.right = this.insert(value, root.right);

            return root;
        }
    }

    deleteItem(value) {
        if ((this.includes(value))) {
            // Get inorder successor (smallest in right subtree)
            function getSuccessor(curr) {
                curr = curr.right;
                while (curr !== null && curr.left !== null)
                    curr = curr.left;
                return curr;
            }

            // Delete a node with value x from BST
            function delNode(root, x) {
                if (root === null)
                    return root;

                if (root.data > x)
                    root.left = delNode(root.left, x);
                else if (root.data < x)
                    root.right = delNode(root.right, x);
                else {
                    // Node with 0 or 1 child
                    if (root.left === null)
                        return root.right;
                    if (root.right === null)
                        return root.left;

                    // Node with 2 children
                    const succ = getSuccessor(root);
                    root.data = succ.data;
                    root.right = delNode(root.right, succ.data);
                }
                return root;
            }

            delNode(this.root, value);
            
        }
    }

    levelOrderForEach(callback) {
        if (typeof callback !== "function") throw Error("Callback is required!");

        if (this.root == null) return;
        let queue = [];
        queue.push(this.root);
        while (queue.length != 0) {
            let curr = queue.shift();
            callback(curr.data);
            if (curr.left) queue.push(curr.left);
            if (curr.right) queue.push(curr.right);
        } 
    }

    inOrderForEach(callback, root = this.root) {
        if (typeof callback !== "function") throw Error("Callback is required!");
        
        if (root == null) return;
        
        this.inOrderForEach(callback, root.left);
        callback(root.data);
        this.inOrderForEach(callback, root.right);
    }

    preOrderForEach(callback, root = this.root) {
        if (typeof callback !== "function") throw Error("Callback is required!");
        
        if (root == null) return;
        
        callback(root.data);
        this.preOrderForEach(callback, root.left);
        this.preOrderForEach(callback, root.right);
    }

    postOrderForEach(callback, root = this.root) {
        if (typeof callback !== "function") throw Error("Callback is required!");
        
        if (root == null) return;
        
        this.postOrderForEach(callback, root.left);
        this.postOrderForEach(callback, root.right);
        callback(root.data);
    }

    height(value, root = this.root) {
        if (!this.includes(value)) return undefined;

        let height = {value : -1};
        heightUtil(value, root, height);
        return height.value;

        function heightUtil(value, root, height) {
            if (!root) return -1;

            let ans = 1 + Math.max(
                heightUtil(value, root.left, height),
                heightUtil(value, root.right, height)
            );

            if (root.data === value) height.value = ans;
            return ans;
        }
        
    }

    depth(value, root = this.root) {
        if (!this.includes(value)) return undefined;

        if (!root) return -1;
    
        let dist = -1;
        
        if (root.data === value ||
            (dist = this.depth(value, root.left)) >= 0 ||
            (dist = this.depth(value, root.right)) >= 0) {
            return dist + 1;
        }
        
        return dist;

    }

    isBalanced() {
        let balanced = {flag: true}
        if (!this.root) return balanced.flag;

        this.preOrderForEach( (value) => {
            let node = getNode(value, this.root);
            balanced.flag = this.height(node.left.data) - this.height(node.right.data) <= 1;
            if (!balanced.flag) return;
            
        })

        return balanced.flag;

        function getNode(value, root) {
            if (!root)
                return root;

            if (root.data == value) return root;
            else {
                let lroot = getNode(root.left);
                let rRoot = getNode(root.right);
                if (lroot) return lroot;
                if (rRoot) return rRoot;
            }

            return root;
        }

    }

    rebalance() {
        let arr = [];
        this.inOrderForEach( (value) => arr.push(value));
        this.root = this.#buildTree(arr)
    }
}

export {Tree}