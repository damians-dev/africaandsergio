import React from 'react'
import './Rsvp.css'



const Rsvp = () => {
  const queryString = window.location.search;
  const urlParams = new URLSearchParams(queryString);
  var n = 0;
  var guests = urlParams.get("G");

  if (!guests) guests = urlParams.get("g");
  const guest_number = () => {
    document.getElementById("guest_number").style.display = "block";
    if (n === 1) return;
    else dropdown();
    return;
  };
  const no_guests = () => {
    document.getElementById("guest_number").style.display = "none";
    return;
  };

  function dropdown() {
    const g_dropdown = document.getElementById("guest_dropdown");
    for (var i = 1; i <= +guests; i++) {
      g_dropdown.innerHTML += `<option value=${i}>${i}</option>`;
    }
    n++;
  }

  const scriptURL = "https://script.google.com/macros/s/AKfycbyEavpG7r9g0bhU1VKcrtPB8nt7colh8-pu44v9-ZVW-KBMunPET3VdWnpHLdp_xqHU/exec"
  function Submit(e) {
    const form = document.querySelector("form")
    e.preventDefault()
    console.log(form)
    const fData = new FormData(form)
    fetch(scriptURL, { method: "POST", body: fData })
    .then(response => alert("Thanks for your response, your form has been succesfully"))
    .then(() => { window.location.reload(); })
    .catch((error) => console.error("Error!", error.message))
  }
  
  return (
    <>
      <section className="rsvp section-unpair" id="rsvp">
          <div className="container">
            <div className="sec-header">
              <span className="title">Confirma tu asistencia</span>
            </div>
            <div className="sec-main">
              <p className="reserved">
                Hemos reservado <b>{guests}</b> lugares en tu honor.
              </p>
              <form
                className="rsvp-form"
                name="rsvp-form"
                id="rsvp-form"
                onSubmit={(e) => Submit(e)}
              >
                <label htmlFor="">Nombre completo:</label>
                <input type="text" name="Nombre" id="name" required />
                <div className="m-top-3"></div>
                <label>¿Asistirá?</label>
                <ul className="m-top-1">
                  <li>
                    <label htmlFor="yes" className="radio">
                      <input
                        type="radio"
                        name="Asistencia"
                        id="yes"
                        className="radio__input"
                        value="Si"
                        onClick={guest_number}
                        required
                      />
                      <div className="radio__radio"></div>
                      Sí, asistiré.
                    </label>
                  </li>
                  <li>
                    <label htmlFor="no" className="radio">
                      <input
                        type="radio"
                        name="Asistencia"
                        id="no"
                        className="radio__input"
                        onClick={no_guests}
                        value="No"
                      />
                      <div className="radio__radio"></div>
                      Lo siento, no podré asistir.
                    </label>
                  </li>
                </ul>
                <label
                  htmlFor="guest_dropdown"
                  id="guest_number"
                  className="m-top-3"
                >
                  Favor de confirmar la cantidad de pases que requiere
                  <select
                    id="guest_dropdown"
                    name="No_Asistentes"
                    className="m-top-1"
                  >
                    <option value="">Seleccionar</option>
                  </select>
                </label>
                <label htmlFor="mensaje" className="m-top-3">
                  Mensaje para los novios:
                </label>
                <textarea name="Mensaje" id="mensaje"></textarea>
                <button id="submit" type="submit">
                  Send
                </button>
              </form>
            </div>
          </div>
        </section>
      </>
  )
}

export default Rsvp