import { Container, Graphics, Sprite, Text } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"

const winFontStyle = {
  fontFamily: "CustomFont",
  fontSize: 80,
  align: "center",
  fill: "0xfec900",
  fontWeight: 800,
  dropShadow: {
    color: '#000000',
    blur: 3,
    distance: 5,
    angle: Math.PI / 4,
    alpha: 0.6,
  },
}

export default class WinScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    // this.addChild()
    this.position.x = Config.width / 2
    this.position.y = Config.height / 2

    this.iceBlock = new Container({label: "IceBlock"})

    let iceBlockImage = new Sprite(this.assets.iceBlock)
    this.iceBlock.alpha = 0
    iceBlockImage.anchor.set(0.5)
    this.iceBlock.addChild(iceBlockImage)

    this.addChild(this.iceBlock)

    this.redFish = new Sprite(this.assets.logoRedFish)
    this.redFish.position.y = -180
    this.redFish.scale.set(0.7)
    this.redFish.anchor.set(0.5)
    this.redFish.alpha = 0
    this.addChild(this.redFish)

    let title = new Text({
      text: "YOUR WIN!",
      style: {
        ...winFontStyle,
        fontSize: 64,
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      }
    })
    title.position.y = -30
    this.iceBlock.addChild(title)

    let balance = new Text({
      text: "12,100 €",
      style: {
        ...winFontStyle,
        fontSize: 120,
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      }
    })
    balance.position.y = 70
    this.iceBlock.addChild(balance)

    this.bonusLabel = new Container({label: "BonusLabel"})
    this.bonusLabel.position.y = -450
    this.bonusLabel.position.x = 180
    this.bonusLabel.alpha = 0
    let bonusText = new Text({
      text: "121x",
      style: {
        ...winFontStyle,
        fontFamily: "CustomFont2",
        fontSize: 120,
      }
    })

    let bonusBackground = new Graphics({label: "BonusBackground"})
    bonusBackground.roundRect(-30, 15, 260, 120, 32)
      .stroke({
        color: "gold",
        width: 16,
      })
      .fill("red")

    this.bonusLabel.addChild(bonusBackground)
    this.bonusLabel.addChild(bonusText)

    this.addChild(this.bonusLabel)

    setTimeout(() => {
      this.play()
    }, 1000)
  }

  play() {
    let tl = gsap.timeline()
    let fishEndPosY = this.redFish.position.y
    this.redFish.position.y = 500

    // Появление рыбы
    tl.to(this.redFish, {
      y: fishEndPosY - 200,
      alpha: 1,
      ease: "power1.out",
    }, 0)

    // Появление блока
    tl.to(this.iceBlock, {
      alpha: 1,
    }, 0)
    tl.to(this.bonusLabel, {
      alpha: 1,
    }, 0)

    // приземление рыбы
    tl.to(this.redFish, {
      y: fishEndPosY,
      duration: 0.1,
      ease: "power1.in",
    })

    tl.to(this.iceBlock, {
      y: 30,
      yoyo: true,
      duration: 0.25,
      repeat: 1
    })
  }
}
