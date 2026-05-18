class Graph{
    constructor(){
        this.adjacencyList = {};
    }
    addVertex(vertex){
        this.adjacencyList[vertex] = [];
    }
    addEdge(v1, v2){
        this.adjacencyList[v1].push(v2);
        this.adjacencyList[v2].push(v1)
        console.log("adjacencyList",this.adjacencyList)
    }
    removeEdge(v1,v2){
        this.adjacencyList[v1] = this.adjacencyList[v1].filter((v)=> v != v2)
        this.adjacencyList[v2] = this.adjacencyList[v2].filter((v)=> v != v1)
        console.log("remove",this.adjacencyList)
    }
    removeVertex(vertex){
        while(this.adjacencyList[vertex].length){
            this.adjacentVertex = this.adjacencyList[vertex].pop();
            this.removeEdge(vertex,this.adjacentVertex)
        }
        delete this.adjacencyList[vertex]
        console.log("remove vertex",this.adjacencyList)
    }
    DFSRecursive(startVertex){
        let result = [];
        let visited = {};
        let adjacencyList = this.adjacencyList;

        function DFS(vertex){
            if(!vertex) return null;
            visited[vertex] = true;
            result.push(vertex);
            adjacencyList[vertex].forEach(nieghbour => {
                    if(!visited[nieghbour]) return DFS(nieghbour)
            });
        }
        DFS(startVertex)
        console.log("result",result)
        return result
    }
    DFSIterative(startVertex){
        let Stack = [startVertex];
        let visted={};
        let result = [];
        let currentVertex;
        visted[startVertex] = true;
        while(Stack.length){
            currentVertex = Stack.pop();
            result.push(currentVertex);

            this.adjacencyList[currentVertex].forEach((nieghbour)=>{
                if(!visted[nieghbour]){
                    visted[nieghbour] = true;
                    Stack.push(nieghbour);
                }
            })
        }
        console.log("result",result)
    }
    BFSIterative(startVertex){
        let Queue = [startVertex];
        let result = [];
        let visited = {};
        let currentVertex;
        visited[startVertex] = true;
        while(Queue.length){
            console.log("result11",result)
            console.log("q",Queue)
             currentVertex = Queue.shift();
             result.push(currentVertex);
             this.adjacencyList[currentVertex].forEach((nieghbour)=>{
                    if(!visited[nieghbour]){
                        Queue.push(nieghbour);
                        visited[nieghbour] = true;
                    }
             })
        }
        
    }
}
const g = new Graph();
// g.addVertex("shani");
// g.addVertex("Ankush");
// g.addVertex("Akash");
// g.addEdge("shani","Ankush");
// g.addEdge("Ankush","Akash");
// g.addEdge("Akash","shani");
// // g.removeEdge("shani","Akash");
// g.removeVertex("shani")
g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");

g.addEdge("A","B");
g.addEdge("A","C");
g.addEdge("B","D");
g.addEdge("C","E");
g.addEdge("D","E");
g.addEdge("D","F");
g.addEdge("E","F");
g.BFSIterative("A")
