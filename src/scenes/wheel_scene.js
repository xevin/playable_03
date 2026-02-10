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

    this.wheelAnimatedScale = 1.4

    this.rollWheelSound = new Howl({
      src: sounds.wheelRoll
    })
    this.wheelResultSound = new Howl({
      src: sounds.wheelResult
    })

    this.background = new Sprite({
      texture: this.assets.wheelBackground,
      anchor: 0.5,
      scale: 0.98,
    })
    this.addChild(this.background)

    this.wheelContainer = new Container({label: "WheelContainer"})
    this.addChild(this.wheelContainer)

    this.wheel = new Sprite(this.assets.wheel)
    this.wheel.anchor.set(0.5)
    // this.wheelContainer.position.y = -70
    this.wheel.scale.set(0.8)
    this.wheelContainer.addChild(this.wheel)

    this.button = new Sprite(this.assets.wheelButton)
    this.button.anchor.set(0.5)
    this.button.scale.set(0.8)
    // this.button.position.y = -70
    this.button.eventMode = "static"
    this.button.on("pointerdown", () => {
      this.rollWheel()
    })
    this.wheelContainer.addChild(this.button)


    this.stick = new Container()
    this.stick.position.y = -this.wheel.height/2 + 30
    let stickRect = new Graphics()
    stickRect.roundRect(-4, 0, 8, 30, 8)
    stickRect.fill(0xff0000)
    this.stick.addChild(stickRect)
    this.wheelContainer.addChild(this.stick)

    this.arrow = new Sprite({
      texture: this.assets.wheelArrow,
      anchor: 0.5,
      scale: 0.8,
      y: - this.wheel.height/2 - 10,
    })
    this.wheelContainer.addChild(this.arrow)

    // ---
    this.bottomPanel = this.createBottomPanel()
    this.bottomPanel.position.x = 0
    this.bottomPanel.position.y = 250
    this.addChild(this.bottomPanel)

    // POINTER
    this.pointer = new Sprite({
      texture: this.assets.pointer,
      scale: 0.5,
      anchor: 0.5,
      angle: -45,
    })
    // this.pointer.scale.set(0.5)
    // this.pointer.anchor.set(0.5)
    // this.pointer.angle = -45
    this.pointer.position.x = 50
    this.pointer.position.y = 35
    this.addChild(this.pointer)

    gsap.to(this.pointer, {
      x: this.pointer.position.x + 70,
      y: this.pointer.position.y + 70,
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
    let positions = [-260, 0, 260]
    for(let i=0; i<3; i++) {
      let _name = "fish" + capitalizeFirstLetter(colors[i]) + "Square"
      let fishSquare = new Sprite(this.assets[_name])
      fishSquare.scale.set(0.47)
      fishSquare.anchor.set(0.5, 0)
      fishSquare.position.x = positions[i]
      container.addChild(fishSquare)

      // На красном квадрате должна быть фишка (ставка)
      if(colors[i] === "red") {
        let chip = this.createChip(100, "purple")
        chip.position.x = fishSquare.position.x + fishSquare.width * 0.35
        chip.position.y = fishSquare.position.y + fishSquare.height / 1.25
        chip.scale.set(0.5)
        container.addChild(chip)
      }
    }

    let colors2 = ["gray", "orange", "black", "red", "green", "purple"]
    this.chipsContainer = new Container({
      y: 320
    })

    container.addChild(this.chipsContainer)
    // this.addChild(this.chipsContainer)
    let chipsValue = [1,2,5,10,50,100]
    for(let i=0; i<6; i++) {
      let _value = chipsValue[i]
      let chip = this.createChip(_value, colors2[i])
      chip.position.x = (i * 132) - 320
      // chip.position.y = 980
      this.chipsContainer.addChild(chip)

      // Обводка "выделенной" фишки
      if (i === 5) {
        let selector = new Graphics()
        selector.circle(chip.position.x, chip.position.y - 3, 65)
          .stroke({width: 12, color: 0xffcf00})
        this.chipsContainer.addChild(selector)
      }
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
      x: this.wheelContainer.scale.x * this.wheelAnimatedScale,
      y: this.wheelContainer.scale.y * this.wheelAnimatedScale,
      duration: 2,
    }, 0.15)

    tl.to(this.stick, {
      angle: -57,
      duration: 0.25,
    }, 0.15)

    tl.to(this.wheelContainer, {
      y: this.wheelContainer.position.y + this.wheelAnimatedPosY,
      duration: 2,
    }, 0.15)

    // Крутим колесо
    tl.to(this.wheel, {
      angle: 3163,
      duration: wheelRotateDuration,
      ease: "power4.out"
    }, 0.15)


    tl.to(this.stick, {
      angle: 0,
      duration: 0.15,
    }, wheelRotateDuration-0.3)

    // чуток откручиваем колесо назад
    tl.to(this.wheel, {
      angle: 3160,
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
    this.wheelResultSound.play()
    setTimeout(() => {
      this.emit("wheelStopped")
    }, 250)
  }

  resize(data) {
    let scale = data.scaleContain

    let bgScaleH = data.height / 2000
    let bgScaleW = data.width / 2000
    this.background.scale.set(Math.max(bgScaleH, bgScaleW))

    if(data.isPortrait) {
      this.wheelContainer.scale.set(scale * 1.3)
      this.wheelAnimatedScale = 1.2
      this.wheelAnimatedPosY = 0
      let bottomPanelScaleX = data.width / 1024
      let bottomPanelScaleY = data.height / 1366
      let bottomPanelScale = Math.min(bottomPanelScaleX, bottomPanelScaleY)
      this.bottomPanel.scale.set(bottomPanelScale)
      this.bottomPanel.position.y = (data.height / 2) - this.bottomPanel.height - (180 * data.scaleContain)
      this.pointer.scale.set(data.scaleContain)
    } else {
      this.wheelAnimatedPosY = (150 * this.wheelContainer.scale.x)
      this.wheelAnimatedScale = 1.4
      this.wheelContainer.scale.set(data.scaleContain)
      this.bottomPanel.scale.set(data.scaleContain)
      this.bottomPanel.position.y = data.height / 7
      this.pointer.scale.set(0.5 * data.scaleContain)
    }
  }
}
