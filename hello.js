function makeGreeting(name) {
  return "Hello, " + (name.trim() || "GitHub") + "!";
}

if (typeof document === "undefined") {
  console.log(makeGreeting(process.argv.slice(2).join(" ")));
} else {
  document.getElementById("greeting-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("message").textContent = makeGreeting(name);
  });
}
