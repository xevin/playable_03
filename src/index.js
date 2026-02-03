import { Application, Graphics } from "pixi.js"
import Config from "./config"
import GuiComponent from "./gui";
import MainScene from "./main_scene";
import { loadTextureFromBase64, loadCustomFont } from "./utils"
import { images, fontData, fontData2 } from "./assets"
import { initDevtools } from "@pixi/devtools"


let assetsLoad = async () => {
  let _images = {...images}

  for(let key in images) {
    _images[key] = await loadTextureFromBase64(images[key])
  }

  return _images
}

const initApp = async () => {
  const app = new Application();
  const gameWrapper = document.getElementById("app")

  await app.init({
    background: Config.backgroundColor,
    resizeTo: window,
    height: Config.height
  });
  gameWrapper.appendChild(app.canvas)


  // --- Ассеты
  const assets = await assetsLoad()
  await loadCustomFont(fontData.src, "CustomFont")
  await loadCustomFont(fontData2.src, "CustomFont2")

  // для плагина в браузере
  initDevtools({app})

  // let dbg = new Graphics()
  // dbg.rect(0, 0, Config.width, Config.height)
  //   .fill(0xee5511)
  // app.stage.addChild(dbg)


  let mainScene = new MainScene({app, assets})
  app.stage.addChild(mainScene)


  let gui = new GuiComponent({app, assets})
  app.stage.addChild(gui)

  function resize() {
    let width = gameWrapper.offsetWidth;
    let height = gameWrapper.offsetHeight;

    let screenScaleH = height / Config.height
    let screenScaleW = width / Config.minWidth
    let screenScale = screenScaleH

    let resizeData = {
      width,
      height,
    }

    resizeData.isPortrait = height > width;

    // contain
    screenScale = Math.min(screenScaleW, screenScaleH)
    // cover
    // screenScale = Math.max(screenScaleW, screenScaleH)

    app.stage.scale.set(screenScale)
    app.renderer.resize(width, height)
    app.stage.position.x = (width - Config.width * screenScale) / 2
    app.stage.position.y = (height - Config.height * screenScale) / 2

    mainScene.resize(resizeData)
    gui.resize(resizeData)
  }

  // Масштабирование холста под размер экрана
  window.addEventListener("resize", resize);
  window.addEventListener("deviceorientation", resize);
  resize()
};


document.addEventListener('DOMContentLoaded', () => {
  if (typeof sdk !== 'undefined' && sdk && sdk.init) {
    try {
      sdk.init(() => {
        sdk.start();
      });

      sdk.on('resize', () => {});

      sdk.on('finish', () => {});
    } catch (error) {
      console.error('Ошибка инициализации SDK:', error);
    }
  }

  initApp();
});

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(() => {}, 1);
}
