class Node{
    constructor(val){
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    push(val){
        var newNode = new Node(val);
        if(this.length === 0){
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
        }
        this.length++;
        return this;
    }
    pop(){
        if(!this.head) return "undefined";
        if(this.length === 1){
            this.head = null;
            this.tail = null;
        }else{
            let popNode = this.tail;
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.length--;
        return this;
    }
    shift(){
        if(!this.head) return "undefined"
        if(this.length === 1){
            this.head = null;
            this.tail = null;
        }
        else{
            let oldNode = this.head;
            this.head = oldNode.next;
            oldNode.next = null;
        }
        this.length--;
        return this;
    }
    unshift(val){
        var newNode = new Node(val);
        if(this.length === 0){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.head.prev = newNode;
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
        return this;
    }
    get(index){
        let count = 0;
        let current = this.head;
        if(index < this.length/2){
            while(index !== count){
                count++;
                current = current.next;
            }
            return current
        }else{
            let count = this.length-1;
            let current = this.tail
            while(index !== count){
                count--;
                current = current.prev;
            }
            return current;
        }
    }
    set(index,val){
        let foundNode = this.get(index);
        if(foundNode !== null){
            foundNode.val = val;
            return true;
        }
        return false;
    }
    insert(index, val){
        if(index < 0 || this.length<index) return "wrong index";
        if(index === 0) return this.unshift(val);
        if(index === this.length) return this.push(val);
        let newNode = new Node(val);
        let beforeNode = this.get(index-1);
        let afterNode = beforeNode.next;
        beforeNode.next = newNode;
        newNode.prev = beforeNode
        newNode.next = afterNode;
        afterNode.prev = newNode;
        this.length++;
        return this;
    }
    remove(index){
        if(index<0 || index>this.length) return "erong index";
        if(index === 0 ) return this.shift();
        if(index === this.length-1) return this.pop();
        let removedNode = this.get(index);
        let beforeNode = removedNode.prev;
        let afterNode = removedNode.next;
        beforeNode.next = afterNode;
        afterNode.prev = beforeNode;
        // removedNode.prev.next = removedNode.next;
        // removedNode.next.prev = removedNode.prev;
        removedNode.next = null;
        removedNode.prev = null;
        this.length--;
        return removedNode;
        
    }
    
    
}

var list = new DoublyLinkedList()
list.push('Harry');
list.push("cavin");
list.push("seth");
        