class Node {
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

let head = new Node(10);
let second = new Node(20);
let third = new Node(30);

head.next = second;
second.next = third;


function traverse(head){
    let current = head;

    while(current !== null){
        console.log(current.data);
        current = current.next;

    }
}
traverse(head);
