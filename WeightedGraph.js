
class PriorityQueue {
    constructor(){
      this.values = [];
    }
    enqueue(val, priority) {
      this.values.push({val, priority});
      this.sort();
    };
    dequeue() {
      return this.values.shift();
    };
    sort() {
      this.values.sort((a, b) => a.priority - b.priority);
    };
  }
class WeightedGraph{
    constructor(){
        this.adjacencyList={};
    }
    addVertex(vertex){
        if(!this.adjacencyList[vertex]) this.adjacencyList[vertex] = [];
    }
    addEdge(vertex1, vertex2, weight){
        this.adjacencyList[vertex1].push({node:vertex2, weight:weight})
        this.adjacencyList[vertex2].push({node:vertex1, weight:weight})

        console.log("parent",this.adjacencyList)
    }

    Dijktra(start,finish){
        let nodes = new PriorityQueue()
        let previous = {};
        let distance = {};
        let smallest;
        let path = [] 

        for(let vertx in this.adjacencyList){
            if(vertx === start){
                distance[vertx] = 0;
                nodes.enqueue(vertx,0)
            }
            else{
                distance[vertx] = Infinity;
                nodes.enqueue(vertx, Infinity)
            }
            previous[vertx] = null;
        }

        while(nodes.values.length){
            smallest = nodes.dequeue().val;
            while(previous[smallest]){
                path.push(smallest);
                smallest = previous[smallest];
            }
            break;
        }  
        if(smallest || distance[smallest] !== Infinity){
            for(let neighbor in this.adjacencyList[smallest]){
                //find neighboring node
                let nextNode = this.adjacencyList[smallest][neighbor];
                //calculate new distance to neighboring node
                let candidate = distance[smallest] + nextNode.weight;
                let nextNeighbor = nextNode.node;
                if(candidate < distance[nextNeighbor]){
                    //updating new smallest distance to neighbor
                    distance[nextNeighbor] = candidate;
                    //updating previous - How we got to neighbor
                    previous[nextNeighbor] = smallest;
                    //enqueue in priority queue with new priority
                    nodes.enqueue(nextNeighbor, candidate);
                }
            }
        } 
        console.log("path",smallest,path.concat(smallest).reverse())
        return path.concat(smallest).reverse();   
    }
    
}

let g = new WeightedGraph()

// wg.addVertex("A");
// wg.addVertex("B");
// wg.addVertex("C");

// wg.addEdge("A","B",10);
// wg.addEdge("B","C",8);
// wg.addEdge("C","A",5);

g.addVertex("A");
g.addVertex("B");
g.addVertex("C");
g.addVertex("D");
g.addVertex("E");
g.addVertex("F");

g.addEdge("A","B",4);
g.addEdge("A","C",2);
g.addEdge("B","E",3);
g.addEdge("C","D",2);
g.addEdge("C","F",4);
g.addEdge("D","E",3);
g.addEdge("D","F",1);
g.addEdge("E","F",1);
g.Dijktra("A","E")


