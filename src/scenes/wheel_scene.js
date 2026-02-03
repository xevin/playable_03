import { Container, Sprite } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import { capitalizeFirstLetter } from "../utils";

export default class WheelScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.x = Config.width / 2

    let background = new Sprite(this.assets.wheelBackground)
    background.anchor.set(0.5)
    background.scale.set(0.94)
    background.position.y = 635
    this.addChild(background)

    this.wheel = new Sprite(this.assets.wheel)
    this.wheel.anchor.set(0.5)
    // this.wheel.position.x = Config.width / 2
    this.wheel.position.y = Config.height / 2 - 70
    this.wheel.scale.set(0.8)
    this.addChild(this.wheel)

    this.button = new Sprite(this.assets.wheelButton)
    this.button.anchor.set(0.5)
    this.button.scale.set(0.8)
    // this.button.position.x = Config.width / 2
    this.button.position.y = Config.height / 2 - 70
    this.button.eventMode = "static"
    this.button.on("pointerdown", () => {
      this.rollWheel()
    })
    this.addChild(this.button)

    let arrow = new Sprite(this.assets.wheelArrow)
    arrow.anchor.set(0.5, 0)
    arrow.scale.set(0.8)
    // arrow.position.x = Config.width / 2
    this.addChild(arrow)
  }

  createChip(label, color) {
    let container = new Container()
    container.label = "Chips" + capitalizeFirstLetter(color)


    return container
  }

  createBottomPanel() {
    let container = new Container()
    container.label = "BottomFishesPanel"

    return container
  }

  async rollWheel() {
    let tl = gsap.timeline()

    tl.to(this.scale, {
      x: 1.45,
      y: 1.45,
      duration: 2,
    }, 0.15)
    tl.to(this, {
      y: -50,
      duration: 2,
    }, 0.15)
    tl.to(this.wheel, {
      angle: 3074,
      duration: 6,
    }, 0.15)

    tl.to(this.wheel, {
      angle: 3070,
      duration: 1,
    }, 6)

    tl.to(this.button.scale, {
      x: 0.72,
      y: 0.72,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
    }, 0)

    await tl
    this.emit("wheelStopped")
  }
}
