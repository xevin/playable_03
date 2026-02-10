import { Container, Sprite, Text } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import { Howl } from "howler"
import { sounds } from "../assets"

export default class RedFishScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.layer02 = this.createLayer02()

    this.layer02.position.x = -this.app.screen.width/2
    this.layer02.position.y = 0
    this.layer02.tint = 0xcccccc
    this.layer02.scale.set(0.8)
    this.addChild(this.layer02)

    this.layer01 = this.createLayer01()

    this.layer01.position.x = this.app.screen.width/2
    this.layer01.position.y = 0
    this.addChild(this.layer01)

    this.alpha = 0

    this.underWaterSound = new Howl({
      src: sounds.underWater
    })
  }

  createFishLayer(configList) {
    let container = new Container({label: "FishLayer"})

    for(let i=0; i<configList.length; i++) {
      let config = configList[i]
      let fishTexture = this.assets.theRedFish
      let fish = new Sprite(fishTexture)
      fish.anchor.set(0.5)
      fish.scale.set(config.scale.x, config.scale.y)
      fish.position.x = config.x
      fish.position.y = config.y
      container.addChild(fish)

      let text = new Text({
        text: config.label,
        style: {
          fontFamily: "CustomFont",
          fontSize: 90,
          fill: 0xffffff,
          align: "left"
        },
        anchor: {
          x: 0.5,
          y: 0.5,
        }
      })
      text.position.x = config.x
      text.position.y = config.y
      text.scale.set(config.scale.y)
      container.addChild(text)
    }

    return container
  }

  createLayer01() {
    return this.createFishLayer([
      {
        x: 0,
        y: 200,
        label: "x10",
        scale: {
          x: 1,
          y: 1,
        }
      },
      {
        x: 500,
        y: -100,
        label: "x50",
        scale: {
          x: 1.3,
          y: 1.3,
        }
      },
      {
        x: 300,
        y: -400,
        label: "x20",
        scale: {
          x: 1.3,
          y: 1.3,
        }
      },
      {
        x: 250,
        y: 450,
        label: "x15",
        scale: {
          x: 0.6,
          y: 0.6,
        }
      },
      {
        x: 0+600,
        y: 200+100,
        label: "x11",
        scale: {
          x: 0.8,
          y: 0.8,
        }
      },
      {
        x: 500+600,
        y: 150,
        label: "x51",
        scale: {
          x: 1.3,
          y: 1.3,
        }
      },
      {
        x: 300+600,
        y: -400+100,
        label: "x21",
        scale: {
          x: 1.1,
          y: 1.1,
        }
      },
      {
        x: 500+600,
        y: 350+100,
        label: "x16",
        scale: {
          x: 0.4,
          y: 0.4,
        }
      },
    ])
  }

  createLayer02() {
    return this.createFishLayer([
      {
        x: 0,
        y: 350,
        label: "x10",
        scale: {
          x: -1.5,
          y: 1.5,
        }
      },
      {
        x: -300,
        y: -200,
        label: "x50",
        scale: {
          x: -1.4,
          y: 1.4,
        }
      },
      {
        x: -800,
        y: -550,
        label: "x20",
        scale: {
          x: -1.1,
          y: 1.1,
        }
      },
      {
        x: 100,
        y: 0,
        label: "x20",
        scale: {
          x: -0.8,
          y: 0.8,
        }
      },
      {
        x: 350,
        y: -450,
        label: "x15",
        scale: {
          x: -0.6,
          y: 0.6,
        }
      },
      {
        x: -700,
        y: 50,
        label: "x10",
        scale: {
          x: -1,
          y: 1,
        }
      },
    ])
  }

  async play() {
    let tl = gsap.timeline()

    this.underWaterSound.play()

    tl.to(this, {
      alpha: 1
    })

    tl.to(this.layer01, {
      x: -Config.width/2,
      duration: 5.5,
      ease: "none",
    }, 0)

    tl.to(this.layer02, {
      x: Config.width * 1.5,
      duration: 7.5,
      ease: "none",
    }, 0)

    let startAway = 5
    // Уходим вниз
    tl.to(this, {
      x: -200,
      duration: 2,
      yoyo: true,
      repeat: 6,
      ease: "power1.inOut",
    }, startAway)

    tl.to(this, {
      y: this.app.screen.height * 1.5,
      duration: 2,
    }, startAway)

    tl.to(this, {
      alpha: 0,
      duration: 1,
      stagger: {
        onStart: () => {
          this.emit("away")

          setTimeout(() => {
            this.underWaterSound.stop()
          }, 250)
        }
      }
    }, startAway)

    await tl
    this.emit("finished")
  }
}

