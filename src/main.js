import './style.css'

import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://github.com/JhonAndYeferson" target="_blank">
      <img src="https://www.americadecali.com/cdn/shop/files/logo-05_0dc22c0f-05ad-4774-b78e-d47922c5d864.png?v=1717606020" class="logo" alt="Vite logo" />
    </a>
    
    <h1>Jhon Y Yeferson!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <H3 class="read-the-docs">
      Bienvenido a la pagina del DIABLO ROJO
    </H3>
  </div>
`

setupCounter(document.querySelector('#counter'))
