// A binary tree is a data structure made of nodes, where each node can have at most two children;

// Types of Binary tree

// FUll Binary tree => each node has 0 or 2 children

// Complete Binary Tree => each level is filled except last level filled in left side 

//Perfect Binary Tree => all levels should be completely filled 

// Binary Search Tree (BST) => Left child values are smaller right child values are larger 

// Balanced Binary Tree => Height is kept roughly equal on both side 

class TreeNode{
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;

    }
}

let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);
console.log("root of the data", root);

// TWO TYPES OF TRAVERSAL BFS/ DFS
        //  DEPTH FIRST SEARCH 
// THREE TYPES OF TRAVERSAL IN DEPTH FIRST SEARCH
// INORDER TRAVERSAL  => LEFT=> ROOT=> RIGHT
//PREORDER TRAVERSAL => ROOT => LEFT => RIGHT 
// POST ORDER TRAVERSAL => LEFT => RIGHT => ROOT
 
         // BREATH FIRST SEARCH 
// LEVEL ORDER TRAVERSAL 

