class Node {
    constructor(data){
        this.data = data;
        this.next = null;

    }
}

let head = new Node(1);
let firstNode = new Node(2);
let secondNode = new Node(3);
let thirdNode = new Node(4);
let fourthNode = new Node(5);

head.next = firstNode;
firstNode.next = secondNode;
secondNode.next = thirdNode;
thirdNode.next = fourthNode;

function middleNode(){

    let slow = head;
    let fast = head;
    while( fast !== null && fast.next !== null){
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
};
let mid = middleNode();
console.log(mid.data);
