class Node{
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

let head = new Node(1);
let firstNode = new Node(2);
let secondNode = new Node(3);
let thirdNode = new Node(4);

head.next = firstNode;
firstNode.next = secondNode;
secondNode.next = thirdNode;

function traverse(head){
    let current = head;

    while(current !== null){
        console.log(current.data);
        current = current.next;
    }
}

console.log("Before:");
traverse(head);

function insertAtBeginning(head,data) {
    let newNode = new Node(data);
    newNode.next = head;
    return newNode;
}

head = insertAtBeginning(head,3);
head = insertAtBeginning(head, 2);
head = insertAtBeginning(head,1);

console.log("After:");
traverse(head);