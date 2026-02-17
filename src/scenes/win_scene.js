import { Container, Graphics, Sprite, Text } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import Phone from "./phone"
import { Howl } from "howler"
import { sounds } from "../assets"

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

    this.whooshSound = new Howl({
      src: sounds.winWhoosh,
    })
    this.hooraySound = new Howl({
      src: sounds.winHooray,
    })
    this.notifySound = new Howl({
      src: sounds.phoneNotify,
    })
    // this.addChild()
    this.position.x = 0 //Config.width / 2
    this.position.y = 0 //Config.height / 2

    this.createIceBlock()

    this.notify = this.createNotify()
    this.notify.alpha = 0

    this.phone = new Phone({...props})
    this.phone.position.y = 1000
    this.phone.scale.set(0.8)
    this.phone.alpha = 0

    this.addChild(this.phone)
  }

  createIceBlock() {
    this.iceBlock = new Container({
      label: "IceBlock",
      alpha: 0,
      y: 100,
    })

    let iceBlockImage = new Sprite({
      texture: this.assets.iceBlock,
      anchor: 0.5,
      scale: 0.8,
    })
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
    this.bonusLabel.position.y = -350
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
  }

  createNotify() {
    let container = new Container({label: "NotifyContainer"})
    container.position.y = -this.app.screen.height / 3 // -400
    container.scale.set(1)
    let background = new Graphics({label: "NotifyBackground"})
    let bgWidth = 600
    let bgHeight = 165
    background.roundRect(bgWidth/-2, bgHeight/-2, bgWidth, bgHeight, 20)
      .fill(0xf2f6f8)
    container.addChild(background)

    let logo = new Sprite({
      texture: this.assets.bankLogo,
      anchor: {
        x: 0,
        y: 0.5
      },
      scale: 0.45,
      x: -bgWidth/2 + 24
    })
    container.addChild(logo)

    let title = new Text({
      text: "Payment received",
      style: {
        fontSize: 40,
        fontWeight: "600"
      },
      anchor: 0.5,
      y: -40,
      x: 30
    })
    container.addChild(title)

    let textContainer = new Container()
    textContainer.position.x = -140
    textContainer.position.y = -10
    let textMessage = new Text({
      text: "You've received",
      style: {
        fontSize: 28,
        // fontWeight: "600"
      },
      anchor: 0,
    })
    textContainer.addChild(textMessage)

    let textMessageValue = new Text({
      text: "12,100 €",
      style: {
        fontSize: 28,
        fill: 0x176914,
        fontWeight: "600"
      },
      anchor: 0,
      y: 0,
      x: 205
    })
    textContainer.addChild(textMessageValue)

    container.addChild(textContainer)

    let textContainer2 = new Container()
    textContainer2.position.x = -140
    textContainer2.position.y = 30
    let textMessage2 = new Text({
      text: "from",
      style: {
        fontSize: 28,
      },
      anchor: 0,
    })
    textContainer2.addChild(textMessage2)

    let textMessageValue2 = new Text({
      text: "ICE FISHING LIVE",
      style: {
        fontSize: 28,
        fill: 0xe0631d,
        fontWeight: "600"
      },
      anchor: 0,
      x: 70
    })
    textContainer2.addChild(textMessageValue2)
    container.addChild(textContainer2)

    this.addChild(container)
    return container
  }

  async play() {
    // DEBUG
    // this.phone.alpha = 1
    // this.phone.position.y = 200
    // this.phone.playNotify()

    this.whooshSound.play()
    let tl = gsap.timeline()
    let fishEndPosY = this.redFish.position.y + 100
    this.redFish.position.y = 500

    // Появление рыбы
    tl.to(this.redFish, {
      y: fishEndPosY - 200,
      alpha: 1,
      duration: 0.7,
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
      duration: 0.15,
      ease: "power1.in",
      stagger: {
        onStart: () => {
          this.hooraySound.play()
        }
      }
    })

    tl.to(this.iceBlock, {
      y: this.iceBlock.position.y + 30,
      yoyo: true,
      duration: 0.25,
      repeat: 1
    })

    await tl

    if (AD_NETWORK && AD_NETWORK === "ironsource") {
      // без уведомления
    } else {
      let tl2 = gsap.timeline().delay(0.5)
      tl2.to(this.notify, {
        alpha: 1,
        ease: "elastic.out",
        duration: 0.6,
      }, 0.3)

      tl2.to(this.notify.scale, {
        x: 1.2,
        y: 1.2,
        ease: "power1.in",
        duration: 0.5,

        stagger: {
          onStart: () => {
            this.notifySound.play()
          }
        }
      }, 0.3)
      tl2.to(this.notify.scale, {
        x: 1,
        y: 1,
        ease: "power1.out",
        duration: 0.3,
      }, 0.8)

      await tl2
    }

    this.playPhone()
  }

  async playPhone() {
    let tl = gsap.timeline().delay(2)

    // Появление телефона
    tl.to(this.notify, {
      alpha: 0,
    }, 0)

    tl.to(this.phone, {
      y: this.app.screen.height / 10,
      alpha: 1,
    }, 0)
    await tl
    await this.phone.playNotify()

    setTimeout(() => {
      this.emit("finished")
      gsap.to(this, {
        alpha: 0
      })
    }, 2000)
  }

  resize(data) {
    this.scale.set(data.scaleContain)
    let phoneScale = this.app.screen.height / 1500

    this.phone.scale.set(0.8)

    this.notify.position.y = ((-this.app.screen.height / 2) + 50) / data.scaleContain

    if(data.isPortrait) {
      this.notify.position.y = ((-this.app.screen.height / 2) + 50) / data.scaleContain

      this.phone.scale.set(1)
    }
  }
}
