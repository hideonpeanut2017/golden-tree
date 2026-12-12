(function attachMovementEngine(globalScope) {
  function directionFromVector(dx, dy) {
    if (Math.abs(dx) >= Math.abs(dy)) {
      return dx < 0 ? "left" : "right";
    }
    return dy < 0 ? "up" : "down";
  }

  function tryMove(player, dx, dy, isBlocked) {
    const facing =
      dx === 0 && dy === 0
        ? player.facing || "down"
        : directionFromVector(dx, dy);
    let x = player.x;
    let y = player.y;

    if (dx !== 0 && !isBlocked(x + dx, y)) {
      x += dx;
    }
    if (dy !== 0 && !isBlocked(x, y + dy)) {
      y += dy;
    }

    return {
      ...player,
      x,
      y,
      facing,
      moving: x !== player.x || y !== player.y,
    };
  }

  function stepToward(player, target, step, bounds) {
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    const distance = Math.hypot(dx, dy);
    if (distance <= 1.5) {
      return {
        ...player,
        x: target.x,
        y: target.y,
        moving: false,
        reached: true,
      };
    }

    const travel = Math.min(distance, step);
    const x = Math.max(
      bounds.minX,
      Math.min(bounds.maxX, player.x + (dx / distance) * travel),
    );
    const y = Math.max(
      bounds.minY,
      Math.min(bounds.maxY, player.y + (dy / distance) * travel),
    );
    return {
      ...player,
      x,
      y,
      facing: directionFromVector(dx, dy),
      moving: x !== player.x || y !== player.y,
      reached: false,
    };
  }

  function findPath(start, target, isBlocked, options = {}) {
    const columns = options.columns || 32;
    const rows = options.rows || 20;
    const startPoint = { x: Math.round(start.x), y: Math.round(start.y) };
    const targetPoint = { x: Math.round(target.x), y: Math.round(target.y) };

    if (
      targetPoint.x < 0 ||
      targetPoint.y < 0 ||
      targetPoint.x >= columns ||
      targetPoint.y >= rows ||
      isBlocked(targetPoint.x, targetPoint.y)
    ) {
      return [];
    }

    if (startPoint.x === targetPoint.x && startPoint.y === targetPoint.y) {
      return [];
    }

    const key = (x, y) => `${x},${y}`;
    const queue = [startPoint];
    const previous = new Map();
    const visited = new Set([key(startPoint.x, startPoint.y)]);
    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    while (queue.length > 0) {
      const current = queue.shift();
      if (current.x === targetPoint.x && current.y === targetPoint.y) {
        const path = [];
        let cursor = targetPoint;
        while (
          cursor.x !== startPoint.x ||
          cursor.y !== startPoint.y
        ) {
          path.push(cursor);
          cursor = previous.get(key(cursor.x, cursor.y));
        }
        return path.reverse();
      }

      for (const [dx, dy] of directions) {
        const next = { x: current.x + dx, y: current.y + dy };
        const nextKey = key(next.x, next.y);
        if (
          next.x < 0 ||
          next.y < 0 ||
          next.x >= columns ||
          next.y >= rows ||
          visited.has(nextKey) ||
          isBlocked(next.x, next.y)
        ) {
          continue;
        }
        visited.add(nextKey);
        previous.set(nextKey, current);
        queue.push(next);
      }
    }

    return [];
  }

  const api = {
    directionFromVector,
    tryMove,
    stepToward,
    findPath,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.GoldenTreeMovement = api;
})(typeof window !== "undefined" ? window : globalThis);
