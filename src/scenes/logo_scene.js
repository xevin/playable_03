import { Container, Sprite } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"

export default class LogoScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.background = new Sprite(this.assets.iceFishingBg)
    this.background.anchor.set(0.5)
    this.background.alpha = 0
    this.addChild(this.background)

    this.content = new Container()
    this.addChild(this.content)

    this.logo = new Sprite({
      texture: this.assets.iceFishingLogo,
      anchor: 0.5,
      alpha: 0,
    })
    this.content.addChild(this.logo)

    this.redFishSquare = new Sprite(this.assets.fishRedSquare)
    this.redFishSquare.anchor.set(0.5)
    this.redFishSquare.scale.set(0.47)
    this.redFishSquare.position.x = Config.width / 2 + 280
    this.redFishSquare.position.y = 780
    this.content.addChild(this.redFishSquare)
  }

  async play() {
    let fadeDuration = 1.0
    let tl = gsap.timeline()
    tl.to(this.background, {
      alpha: 1,
      duration: fadeDuration
    })
    tl.to(this.logo, {
      alpha: 1,
      duration: fadeDuration
    }, 0)

    tl.to(this.redFishSquare, {
      angle: 30,
      x: 0,
      y: 0,
    }, fadeDuration - 0.4)

    tl.to(this.redFishSquare.scale, {
      x: this.scale.x * 1.2,
      y: this.scale.y * 1.2,
      yoyo: true,
      repeat: 1,
      duration: 0.35,
    }, fadeDuration - 0.4)

    await tl
    setTimeout(() => {
      this.emit("finished")
      this.redFishSquare.visible = false
      gsap.to(this, {
        alpha: 0,
        duration: 1.4,
      })
    }, 1000)
  }

  resize(data) {
    this.scaleCover = data.scaleCover
    this.redFishSquare.scale.set(0.47 * data.scaleContain)

    if(data.isPortrait) {
      this.background.scale.set(data.height/1024)
    } else {
      this.background.scale.set(data.width/1024)
    }
  }
}
