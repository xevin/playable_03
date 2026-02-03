import { Container, Sprite } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import { capitalizeFirstLetter } from "../utils"
import { Howl } from "howler"
import { sounds } from "../assets"


export default class WheelScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.x = Config.width / 2

    this.rollWheelSound = new Howl({
      src: sounds.wheelRoll
    })

    this.wheelContainer = new Container({label: "WheelContainer"})
    this.addChild(this.wheelContainer)

    let background = new Sprite(this.assets.wheelBackground)
    background.anchor.set(0.5)
    background.scale.set(0.94)
    background.position.y = 635
    this.wheelContainer.addChild(background)

    this.wheel = new Sprite(this.assets.wheel)
    this.wheel.anchor.set(0.5)
    this.wheel.position.y = Config.height / 2 - 70
    this.wheel.scale.set(0.8)
    this.wheelContainer.addChild(this.wheel)

    this.button = new Sprite(this.assets.wheelButton)
    this.button.anchor.set(0.5)
    this.button.scale.set(0.8)
    // this.button.position.x = Config.width / 2
    this.button.position.y = Config.height / 2 - 70
    this.button.eventMode = "static"
    this.button.on("pointerdown", () => {
      this.rollWheel()
    })
    this.wheelContainer.addChild(this.button)

    let arrow = new Sprite(this.assets.wheelArrow)
    arrow.anchor.set(0.5, 0)
    arrow.scale.set(0.8)
    // arrow.position.x = Config.width / 2
    this.addChild(arrow)

    let colors = ["gray", "orange", "black", "red", "green", "purple"]
    for(let i=0; i<6; i++) {
      let chip = this.createChip("3", colors[i])
      chip.position.x = (i * 132) - 265
      this.addChild(chip)
    }
  }

  createChip(label, color) {
    let container = new Container()
    let name = "chips" + capitalizeFirstLetter(color)
    container.label = capitalizeFirstLetter(name)

    let chip = new Sprite(this.assets[name])
    chip.anchor.set(1)
    chip.scale.set(0.5)
    chip.position.y = 1048
    container.addChild(chip)

    return container
  }

  createBottomPanel() {
    let container = new Container()
    container.label = "BottomFishesPanel"

    return container
  }

  async rollWheel() {
    if (this.isAlreadyRoll) {
      return
    }

    this.isAlreadyRoll = true
    let tl = gsap.timeline()
    let wheelRotateDuration = 5.4

    this.rollWheelSound.play()
    tl.to(this.wheelContainer.scale, {
      x: 1.45,
      y: 1.45,
      duration: 2,
    }, 0.15)

    tl.to(this.wheelContainer, {
      y: -50,
      duration: 2,
    }, 0.15)

    // Крутим колесо
    tl.to(this.wheel, {
      angle: 3073,
      duration: wheelRotateDuration,
      ease: "power4.out"
    }, 0.15)

    // чуток откручиваем колесо назад
    tl.to(this.wheel, {
      angle: 3070,
      duration: 0.7,
      ease: "power1.inOut"
    }, wheelRotateDuration)

    tl.to(this.button.scale, {
      x: 0.72,
      y: 0.72,
      duration: 0.2,
      yoyo: true,
      repeat: 1,
      ease: "power1.in",
    }, 0)

    await tl
    this.emit("wheelStopped")
  }
}
