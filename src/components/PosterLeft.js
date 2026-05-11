class PosterLeft extends HTMLElement {
  constructor() {
    super();

    const imagePath = "./src/assets/persona.png";

    this.innerHTML = `
      <div class="left poster">

        <div class="title">
          <span class="main">LA SEDE</span>
          <span class="sub">TE ACOMPAÑA</span>
        </div>

        <div class="message">
          <p>El respeto no se negocia</p>
          <strong>¡Pará ya de acosar!</strong>
        </div>

        <div class="people">
          <img src="${imagePath}" class="p1">
        </div>

      </div>
    `;
  }

  connectedCallback() {
    const poster = this.querySelector(".poster");

    poster.addEventListener("mousemove", (e) => {
      const x = (e.offsetX / poster.offsetWidth - 0.5) * 8;

      const y = (e.offsetY / poster.offsetHeight - 0.5) * 8;

      poster.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    poster.addEventListener("mouseleave", () => {
      poster.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}

customElements.define("poster-left", PosterLeft);
