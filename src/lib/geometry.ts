import type { GameObject, Vector } from '@/types';

export function checkCollision(objA: GameObject, objB: GameObject): boolean {
  return (
    objA.position.x < objB.position.x + objB.size.x &&
    objA.position.x + objA.size.x > objB.position.x &&
    objA.position.y < objB.position.y + objB.size.y &&
    objA.position.y + objA.size.y > objB.position.y
  );
}

// Helper for isPointInTriangle
function sign(p1: Vector, p2: Vector, p3: Vector): number {
  return (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
}

export function isPointInTriangle(pt: Vector, v1: Vector, v2: Vector, v3: Vector): boolean {
  const d1 = sign(pt, v1, v2);
  const d2 = sign(pt, v2, v3);
  const d3 = sign(pt, v3, v1);

  const has_neg = d1 < 0 || d2 < 0 || d3 < 0;
  const has_pos = d1 > 0 || d2 > 0 || d3 > 0;

  return !(has_neg && has_pos);
}

export function getDistance(p1: Vector, p2: Vector): number {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
}
