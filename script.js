const form = document.getElementById("form");
console.log("this is form test to get user data")
const handleSummit = (e) => {
 e.preventDefault(e);

 const formData = new FormData(e.target);
 const data = Object.fromEntries(formData);

 console.log(data);
}

form.addEventListener("submit", handleSummit);
