let a = 3;
let b = -5;
let c = 1;
let sol1, sol2;

sol1 = (-b + Math.sqrt(b**2 -4*a*c))/(2*a);
sol2 = (-b - Math.sqrt(b**2 -4*a*c))/(2*a);

console.log("Primera solucion",Number(sol1.toFixed(2)));
console.log("Segunda solucion",Number(sol2.toFixed(2)));
