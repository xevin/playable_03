import { Container, Sprite, Text } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import { Howl } from "howler"
import { sounds } from "../assets"
import { InstallManager } from "../components/InstallManager"
import { sdk } from '@smoud/playable-sdk'

export default class DownloadScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.isPortrait = false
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

    this.dl = new Container()

    this.downloadButtonContainer.addChild(downloadText)
    this.dl.addChild(this.downloadButtonContainer)

    this.logo = new Sprite({
      texture: this.assets.downloadLogo,
      anchor: 0.5,
      scale: 0
    })
    this.logoContainer = new Container()
    this.logoContainer.addChild(this.logo)
    this.content.addChild(this.logoContainer)

    this.text = new Container({
      label: "TextContainer",
      y: 800,
      alpha: 0,
    })

    this.label250 = new Sprite({
      texture: this.assets.downloadLabel250,
      scale: 0.3,
      x: 10,
      anchor: {
        x: 0,
        y: 0.5,
      }
    })
    this.label1500 = new Sprite({
      texture: this.assets.downloadLabel1500,
      scale: 0.4,
      x: -10,
      anchor: {
        x: 1,
        y: 0.5,
      }
    })

    this.text.addChild(this.label250)
    this.text.addChild(this.label1500)

    this.addChild(this.content)
    this.content.addChild(this.text)
    this.content.addChild(this.dl)

    this.installManager = new InstallManager()
  }

  async onClickDownload() {
    await this.installManager.triggerSDKDownload()
    sdk.install()
  }

  async play() {
    this.whooshSound.play()
    let tl = gsap.timeline()
    this.downloadButtonContainer.position.y += 200
    this.logo.position.y = 0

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
      y: 0,
      alpha: 1,
      duration: 1,
      ease: "elastic.out(1,0.5)"
    }, 1)
    await gsap
  }

  resize(data) {
    this.isPortrait = data.isPortrait
    this.background.scale.set(data.scaleCover)
    this.content.scale.set(data.scaleContain)

    if (data.isPortrait) {
      this.logoContainer.position.y = this.app.screen.height / -4 / this.content.scale.x
      this.dl.position.y = this.app.screen.height / 4 / this.content.scale.x

      this.label250.anchor.set(0.5, 0)
      this.label250.scale.set(0.7)
      this.label1500.anchor.set(0.5, 1)
      this.label1500.scale.set(0.7)
    } else {
      this.logoContainer.position.y = (this.app.screen.height / -4  + 30) / this.content.scale.x
      this.dl.position.y = this.app.screen.height * 0.3 / this.content.scale.x

      this.label250.anchor.set(0, 0)
      this.label1500.anchor.set(1, 0)
    }
  }
}
