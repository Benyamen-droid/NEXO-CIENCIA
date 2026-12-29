/* Experimental BFS over the synthetic 002-B fixture. Renderer-independent. */
(function (global) {
  "use strict";
  function shortestPath(documents, edges, origin, destination) {
    const nodes = new Set(documents.map(document => document.id));
    if (!nodes.has(origin) || !nodes.has(destination)) return null;
    if (origin === destination) return { nodes: [origin], edges: [], hops: 0 };
    const adjacency = new Map([...nodes].map(id => [id, []]));
    for (const edge of edges) {
      if (!nodes.has(edge.source) || !nodes.has(edge.target) ||
          edge.type !== "synthetic_tfidf_cosine" || edge.weight < 0.35) continue;
      adjacency.get(edge.source).push({ next: edge.target, edge });
      adjacency.get(edge.target).push({ next: edge.source, edge });
    }
    for (const list of adjacency.values()) list.sort((a,b) => a.next.localeCompare(b.next));
    const seen = new Set([origin]);
    const previous = new Map();
    const queue = [origin];
    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      if (current === destination) {
        const path = [current], traversed = [];
        let cursor = current;
        while (cursor !== origin) {
          const step = previous.get(cursor);
          traversed.push(step.edge);
          cursor = step.from;
          path.push(cursor);
        }
        return { nodes: path.reverse(), edges: traversed.reverse(), hops: traversed.length };
      }
      for (const neighbor of adjacency.get(current)) {
        if (seen.has(neighbor.next)) continue;
        seen.add(neighbor.next);
        previous.set(neighbor.next, { from: current, edge: neighbor.edge });
        queue.push(neighbor.next);
      }
    }
    return null;
  }
  global.NexoRoutes = Object.freeze({ shortestPath });
})(globalThis);
