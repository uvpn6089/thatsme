console.log("Hello, World!");


fetch('https://thatsme.uvpn6089.workers.dev/api/users/1')
  .then(response => response.json())
  .then(json => console.log(json))

