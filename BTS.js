class Node {
    constructor(value) {
        this.value = value;
        this.right = null;
        this.left = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    insert(value){
        let newNode = new Node(value);
        if(this.root === null){
            this.root = newNode;
            // console.log("root",this)
            return this;
        }else{
            let current  = this.root;
            while (true) {
                if(value < current.value){
                    if(current.left === null){
                        current.left = newNode
                        // console.log("left",this)
                        return this;
                    }else{
                        current = current.left
                    }
                }else if(value > current.value){
                    if(current.right === null){
                        current.right = newNode;
                        // console.log("right",this)
                        return this;
                    }else{
                        current = current.right;
                    }
                }
            }
        }
    }
    find(value){
        let current = this.root;
        let found = false;
        if(this.root === null) return false
        while(current && !found){
            if(value < current.value){
                current = current.left;
            }else if(value > current.value){
                current =  current.right;
            }else{
                found = true;
            }
        }
        // console.log("found",found,current)
        return current
    }
    BFS(){
        let node = this.root;
        let queue = [];
        let data = [];
        queue.push(node);
        while(queue.length){
            node = queue.shift();
            data.push(node.value);
            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }
    console.log("data",data)
        return data
    }
    DFSPreorder(){
        // let current = this.root;
        let data = [];
        function traverse(node){
            data.push(node.value)
            if(node.left) traverse(node.left)
            if(node.right) traverse(node.right)
        }
        traverse(this.root)
        console.log("data",data)
        return data
    }
    DFSPostorder(){
        // let current = this.root;
        let data = [];
        function traverse(node){
            if(node.left) traverse(node.left)
            if(node.right) traverse(node.right)
            data.push(node.value)
        }
        traverse(this.root)
        console.log("postorder",data)
        return data
    }
    DFSInorder(){
        // let current = this.root;
        let data = [];
        function traverse(node){
            if(node.left) traverse(node.left)
            data.push(node.value)
            if(node.right) traverse(node.right)
        }
        traverse(this.root)
        console.log("in",data)
        return data
    }
}

let tree = new BinarySearchTree();
tree.insert(10)
tree.insert(5);
tree.insert(7);
tree.insert(12);
tree.insert(11);
tree.insert(17);
// tree.BFS()
// tree.DFSPreorder()
// tree.DFSPostorder()
tree.DFSInorder()

// tree.insert(33);
// tree.find(7)
// tree.root.right = new Node(15);
// tree.root.left = new Node(7);