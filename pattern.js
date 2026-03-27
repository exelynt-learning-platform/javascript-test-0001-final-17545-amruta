let n = 4;

console.log("*");

for (let i = 1; i <= n; i++) {
    let line = "*";
    for (let j = 1; j <= i; j++) {
        line += "  ";
    }
    line += "*";
    console.log(line);
}

for (let i = n - 1; i >= 1; i--) {
    let line = "*";
    for (let j = 1; j <= i; j++) {
        line += "  ";
    }
    line += "*";
    console.log(line);
}

console.log("**");
console.log("*");