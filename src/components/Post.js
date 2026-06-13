const scriptURL = "https://script.google.com/macros/s/AKfycbyEavpG7r9g0bhU1VKcrtPB8nt7colh8-pu44v9-ZVW-KBMunPET3VdWnpHLdp_xqHU/exec"
const form = document.forms['rsvp-info']

form.addEventListener('submit', e => {
  e.preventDefault();
  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then(response => alert("Thanks for your response, your form has been succesfully"))
    .then(() => { window.location.reload(); })
    .catch((error) => console.error("Error!", error.message));
})