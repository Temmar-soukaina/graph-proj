class Graph {
  constructor(isDirected = false) {
    this.adjacencyList = {};
    this.isDirected = isDirected;
  }

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);
    this.adjacencyList[u].push(v);
    if (!this.isDirected) {
      this.adjacencyList[v].push(u);
    }
  }

  removeEdge(u, v) {
    if (this.adjacencyList[u]) {
      this.adjacencyList[u] = this.adjacencyList[u].filter(
        (vertex) => vertex !== v
      );
    }
    if (!this.isDirected && this.adjacencyList[v]) {
      this.adjacencyList[v] = this.adjacencyList[v].filter(
        (vertex) => vertex !== u
      );
    }
  }

  hasEdge(u, v) {
    if (!this.adjacencyList[u]) return false;
    return this.adjacencyList[u].includes(v);
  }

  printGraph() {
    for (let vertex in this.adjacencyList) {
      console.log(`${vertex} -> ${this.adjacencyList[vertex].join(", ")}`);
    }
  }

  dfs(start) {
    const visited = {};
    const result = [];

    const dfsHelper = (vertex) => {
      if (!vertex) return;
      visited[vertex] = true;
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited[neighbor]) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    return result;
  }

  bfs(start) {
    const visited = {};
    const queue = [start];
    const result = [];
    visited[start] = true;

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjacencyList[vertex]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push(neighbor);
        }
      }
    }

    return result;
  }
}

console.log("Undirected Graph");
const undirectedGraph = new Graph(false);

undirectedGraph.addEdge("A", "B");
undirectedGraph.addEdge("A", "C");
undirectedGraph.addEdge("B", "D");
undirectedGraph.addEdge("C", "D");
undirectedGraph.addEdge("D", "E");

console.log("Adjacency List:");
undirectedGraph.printGraph();

console.log("\nDFS starting from 'A':");
console.log(undirectedGraph.dfs("A").join(" -> "));

console.log("\nBFS starting from 'A':");
console.log(undirectedGraph.bfs("A").join(" -> "));

console.log("\nHas edge A-B:", undirectedGraph.hasEdge("A", "B")); 
console.log("Has edge A-D:", undirectedGraph.hasEdge("A", "D")); 

undirectedGraph.removeEdge("A", "B");
console.log("\nAfter removing edge A-B:");
undirectedGraph.printGraph();
console.log("Has edge A-B:", undirectedGraph.hasEdge("A", "B")); 

console.log("\n Directed Graph ");
const directedGraph = new Graph(true);

directedGraph.addEdge("A", "B");
directedGraph.addEdge("A", "C");
directedGraph.addEdge("B", "D");
directedGraph.addEdge("C", "D");

console.log("Adjacency List:");
directedGraph.printGraph();

console.log("\nDFS starting from 'A':");
console.log(directedGraph.dfs("A").join(" -> "));

console.log("\nBFS starting from 'A':");
console.log(directedGraph.bfs("A").join(" -> "));

console.log("\nHas edge A-B:", directedGraph.hasEdge("A", "B")); 
console.log("Has edge B-A:", directedGraph.hasEdge("B", "A")); 