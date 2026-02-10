import { Container, Sprite, Text } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import { Howl } from "howler"
import { sounds } from "../assets"

export default class DownloadScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.alpha = 0

    this.whooshSound = new Howl({
      src: sounds.downloadWhoosh
    })

    this.background = new Sprite({
      texture: this.assets.wheelBackground,
      anchor: 0.5,
      alpha: 0,
    })
    this.addChild(this.background)

    this.content = new Container({label: "Content"})

    this.downloadButtonContainer = new Container({
      label: "DownloadButtonContainer",
      y: this.app.screen.height / 3,
      alpha: 0,
    })

    this.downloadButtonContainer.eventMode = "static"
    this.downloadButtonContainer.on("pointerdown", () => {
      this.onClickDownload()
    })

    this.downloadButton = new Sprite(this.assets.downloadButton)
    this.downloadButton.anchor.set(0.5)
    this.downloadButtonContainer.addChild(this.downloadButton)

    let downloadText = new Text({
      text: "DOWNLOAD",
      style: {
        fontFamily: "CustomFont",
        fontSize: 80,
        fill: 0xFFFFFF,
        stroke: 0x002b7a,
        strokeThickness: 8,
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      },
      // y: 700,
    })

    this.downloadButtonContainer.addChild(downloadText)
    this.content.addChild(this.downloadButtonContainer)

    this.logo = new Sprite({
      texture: this.assets.downloadLogo,
      anchor: 0.5,
      y: -200,
      // scale: 0.8,
      scale: 0
    })
    this.content.addChild(this.logo)

    this.text = new Container({
      label: "TextContainer",
      y: 800,
      alpha: 0,
    })
    this.winPrizeText = "1500 € \n+250 FS"
    this.content.addChild(this.text)
    this.textLabel = new Text({
      text: this.winPrizeText,
      style: {
        fontFamily: "CustomFont",
        fontSize: 120,
        fill: 0xe0effb,
        stroke: 0x011f4d,
        strokeThickness: 8,
        lineHeight: 0,
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      },
      y: 0,
    })
    this.textShadowLabel = new Text({
      text: this.winPrizeText,
      style: {
        fontFamily: "CustomFont",
        fontSize: 120,
        fill: 0x0e7bcd,
        stroke: 0x011f4d,
        strokeThickness: 8,
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      },
      y: 8,
      x: 8
    })

    this.text.addChild(this.textShadowLabel)
    this.text.addChild(this.textLabel)
    this.addChild(this.content)
  }

  onClickDownload() {
    if (window?.sdk) {
      sdk.install()
    }
  }

  async play() {
    this.whooshSound.play()
    let tl = gsap.timeline()

    tl.to(this, {
      alpha: 1
    })
    tl.to(this.background, {
      alpha: 1,
      duration: 1,
    }, 0)

    tl.to(this.logo.scale, {
      x: 0.8,
      y: 0.8,
      duration: 1,
      ease: "elastic.out(1,0.5)",
    }, 0.5)

    tl.to(this.text, {
      y: 100,
      alpha: 1,
      duration: 1,
      ease: "elastic.out(1,0.5)"
    }, 0.7)

    tl.to(this.downloadButtonContainer, {
      y: this.app.screen.height * 0.5,
      alpha: 1,
      duration: 1,
      ease: "elastic.out(1,0.5)"
    }, 1)
    await gsap
  }

  resize(data) {
    this.background.scale.set(data.scaleCover)
    this.content.scale.set(data.scaleContain)

    if (data.isPortrait) {
      this.winPrizeText = "1500 € \n+250 FS"
      this.logo.position.y = this.app.screen.height / -2
    } else {
      this.winPrizeText = "1500 € +250 FS"
      this.logo.position.y = this.app.screen.height / -2
    }

    this.textLabel.text = this.winPrizeText
    this.textShadowLabel.text = this.winPrizeText
  }
}
