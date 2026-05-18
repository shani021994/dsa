class Node {
    constructor(val) {
        this.value = val;
        this.next = null
    }
}

class SinglyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = null;
    }
    push(val){
         let newNode = new Node(val)
        if(!this.head){
           this.head = newNode;
            this.tail = this.head
            
        }else{
            this.tail.next = newNode;
            this.tail = newNode
        }
        this.length ++;
        return this;
    }
    traverse(){
        let current = this.head;
        while (current) {
            console.log(current)
            current = current.next;
        }
    }
    pop(){
        if(!this.head){return undefined}
        let current = this.head;
        let newTail = current;
        while(current.next){
            newTail = current
            current = current.next;
        }
        this.tail = newTail;
        this.tail.next = null;
        this.length--;
        if(this.length === 0){
            this.head = null;
            this.tail = null;
        }
        return current;
    }
    shift(){
        if(!this.head) return undefined;
        let temp = this.head;
        this.head = this.head.next
        this.length--;
        if(this.length === 0){
            return null
        }
        return current;
    }

    unShift(val){
        let newNode = new Node(val)
        if(!this.head) return undefined;
        newNode.next = this.head;
        this.head = newNode;
        this.length++
    }

     get(index){
        if(index < 0 || index >= this.length) return null;
        var counter = 0;
        var current = this.head;
        while(counter !== index){
            current = current.next;
            counter++;
        }
        return current;
    }
    set(val,index){
        let foundNode = this.get(index);
        if(foundNode){
            foundNode.value = val;
            return true
        }
        return false
    }

    
    insert(val,index){
        if(index<0 || index > this.length) return false
        if(index ===0 ) return !!this.unshift(val);
        if(index === this.length) return !!this.push(val)
        let newNode = new Node(val)
        let prev = this.get(index-1)
        let temp = prev.next;
        prev.next = newNode.value
        newNode.next = temp;
        this.length ++
        return true
    }

    remove(index){
        if(index<0 || index>= this.length) return undefined
        if(index === 0) return this.shift()
        if(index === this.length) return this.unshift()

        let prev = this.get(index-1);
        let current = this.get(index)
        prev.next = current.next;
        this.length--;
        return current;
    }
    print(){
        let arr=[];
        let current = this.head;
        while(current){
            arr.push(current.value)
            current = current.next
        }
        console.log("arr",arr)
    }

     reverse(){
      var node = this.head;
      this.head = this.tail;
      this.tail = node;
      var next;
      var prev = null;
      for(var i = 0; i < this.length; i++){
        next = node.next;
        node.next = prev;
        prev = node;
        node = next;
      }
      return this;
    }
    
}

var list = new SinglyLinkedList()
list.push("HELLO")
list.push("GOODBYE")
list.push("Last21")
