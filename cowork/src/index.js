function greet(name) {
  return `Hello, ${name}! Welcome to Cowork.`;
}

function main() {
  console.log(greet('World'));
}

if (require.main === module) {
  main();
}

module.exports = { greet };
