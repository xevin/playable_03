import { Container, Graphics, Sprite, Text } from "pixi.js"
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
    let chipsValue = [1,2,5,10,50,100]
    for(let i=0; i<6; i++) {
      let _value = chipsValue[i]
      let chip = this.createChip(_value, colors[i])
      chip.position.x = (i * 132) - 320
      chip.position.y = 980
      this.addChild(chip)

      // Обводка "выделенной" фишки
      if (i === 5) {
        let selector = new Graphics()
        selector.circle(chip.position.x, chip.position.y - 3, 65)
          .stroke({width: 12, color: 0xffcf00})
        this.addChild(selector)
      }
    }

    // ---
    let fishSquares = this.createBottomPanel()
    fishSquares.position.x = 0
    fishSquares.position.y = 780
    this.addChild(fishSquares)

    // POINTER
    this.pointer = new Sprite(this.assets.pointer)
    this.pointer.scale.set(0.5)
    this.pointer.anchor.set(0.5)
    this.pointer.angle = -45
    this.pointer.position.x = 50
    this.pointer.position.y = 530
    this.addChild(this.pointer)

    gsap.to(this.pointer, {
      x: 200,
      y: 650,
      yoyo: true,
      repeat: -1
    })
  }

  createChip(label, color) {
    let container = new Container()
    let name = "chips" + capitalizeFirstLetter(color)
    container.label = capitalizeFirstLetter(name)

    let chip = new Sprite(this.assets[name])
    chip.anchor.set(0.5)
    chip.scale.set(0.55)
    container.addChild(chip)

    let text = new Text({
      text: label,
      style: {
        fontFamily: "CustomFont",
        fontSize: 32,
        fill: 0xffffff,
        align: "center"
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      }
    })

    container.addChild(text)

    return container
  }

  createBottomPanel() {
    let container = new Container()
    container.label = "BottomFishesPanel"

    let colors = ["blue", "orange", "red"]
    let positions = [-260, 10, 280]
    for(let i=0; i<3; i++) {
      let _name = "fish" + capitalizeFirstLetter(colors[i]) + "Square"
      console.log("fish name", _name)
      let fishSquare = new Sprite(this.assets[_name])
      fishSquare.scale.set(0.47)
      fishSquare.anchor.set(0.5)
      fishSquare.position.x = positions[i]
      container.addChild(fishSquare)
    }
    return container
  }

  async rollWheel() {
    if (this.isAlreadyRoll) {
      return
    }

    this.pointer.visible = false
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
