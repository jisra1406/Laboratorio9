class SignRight extends HTMLElement {
  constructor() {
    super();

    this.innerHTML = `
      <div class="right sign">

        <ul>
          <li>Aulas 5, 6, 7 <span>➜</span></li>

          <li>Apoyo Informático <span>➜</span></li>

          <li>Servidores <span>➜</span></li>

          <li>Laboratorio 1 y 2 <span>➜</span></li>

          <li>
            Coordinación Informática Empresarial
            <span>➜</span>
          </li>
        </ul>

        <div class="footer">UCR</div>

      </div>
    `;
  }

  connectedCallback() {
    const sign = this.querySelector(".sign");

    sign.addEventListener("mousemove", (e) => {
      const x = (e.offsetX / sign.offsetWidth - 0.5) * 8;

      const y = (e.offsetY / sign.offsetHeight - 0.5) * 8;

      sign.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    sign.addEventListener("mouseleave", () => {
      sign.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}

customElements.define("sign-right", SignRight);
