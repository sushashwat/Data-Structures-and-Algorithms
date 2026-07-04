class Node{
constructor(data){

    this.data = data;
    this.next = null;
}
}


function search(head,key){
    let current = head;

    while(current !== null){

        if(current.data === key){
            return true;
        }
        current = current.next;
    }
    return false;
}
