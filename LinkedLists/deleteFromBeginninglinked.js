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

head.next = firstNode;
firstNode.next = secondNode;
secondNode.next = thirdNode;

function deleteBeginning(head){
    if( head == null){
        console.log("head is empty");
        return null;
    }
    let temp = head;
    head = head.next;
    temp = null;  
    return head;
} 
head = deleteBeginning(head);

function printList(head){
    let currentNode = head;

    while( currentNode != null){
        console.log(currentNode.data);
        currentNode = currentNode.next;
    }
}

printList(head);