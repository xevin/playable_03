import { AnimatedSprite, Container, Graphics, Rectangle, Sprite, Text, Texture } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"


export default class FishingScene extends Container {
  bonus = 1
  bonusLabel

  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.x = Config.width / 2
    this.position.y = -Config.height
    this.background = new Sprite(this.assets.fishingBackground)
    this.background.anchor.set(0.5)

    this.addChild(this.background)

    this.addChild(this.createBonusLabel())

    // this.playBonus()
    // {label: "Fisher"}
    this.fisher = this.createFisher()
    // this.fisher.position.y = 1300
    this.fisher.position.x = -500
    this.fisher.position.y = -320
    this.addChild(this.fisher)

    this.helicopter = this.createHelicopter()
    this.helicopter.position.x = 0
    this.helicopter.position.y = -320
    this.helicopter.alpha = 0.2
    this.addChild(this.helicopter)
    // this.helicopter.play()

    this.helicopter2 = this.createHelicopter2()
    this.helicopter2.position.x = 500
    this.helicopter2.position.y = -320
    this.helicopter2.alpha = 0.2
    this.addChild(this.helicopter2)
    // this.helicopter2.play()
  }

  createBonusLabel() {
    let container = new Container({label: "BonusContainer"})
    this.bonusLabel = new Text({
      text: "0x",
      style: {
        fontFamily: "CustomFont2",
        fill: 0xffcf00,
        fontSize: 80,
        align: "center",
      },
      anchor: {
        x: 0.5,
        y: 0.5,
      },
      label: "BonusLabel"
    })
    container.position.y = Config.height / 2 - 120
    container.addChild(this.bonusLabel)

    let frame = new Graphics({label: "YellowFrame"})
    let frameWidth = 200
    let frameHeight = 140
    frame.rect(-frameWidth/2, -frameHeight/2, frameWidth, frameHeight).stroke({
      width: 20,
      color: 0xffcf00
    })
    container.addChild(frame)
    return container
  }

  createFisher() {
    let frames = []
    let w = 270
    for(let i=0; i<43; i++) {
      console.log("i", i*w)
      let frame = new Rectangle(i*w, 0, w, 512)
      let texture = new Texture({
        source: this.assets.fisherFrames,
        frame
      })
      frames.push(texture)
    }
    let anim = new AnimatedSprite(frames)
    anim.loop = false
    anim.animationSpeed = 0.1
    return anim
  }

  createHelicopter() {
    let frames = []
    let w = 512
    for(let i=0; i<19; i++) {
      let frame = new Rectangle(i*w, 0, w, 308)
      let texture = new Texture({
        source: this.assets.helicopterFrames,
        frame
      })
      frames.push(texture)
    }
    let anim = new AnimatedSprite(frames)
    anim.loop = false
    anim.animationSpeed = 0.2
    return anim
  }

  createHelicopter2() {
    let frames = []
    let w = 512
    let h = 257
    for(let i=0; i<30; i++) {
      let frame = new Rectangle(0, i*h, w, h)
      let texture = new Texture({
        source: this.assets.helicopter2Frames,
        frame
      })
      frames.push(texture)
    }

    for(let i=29; i>0; i--) {
      let frame = new Rectangle(0, i*h, w, h)
      let texture = new Texture({
        source: this.assets.helicopter2Frames,
        frame
      })
      frames.push(texture)
    }

    let anim = new AnimatedSprite(frames)
    anim.loop = true
    anim.animationSpeed = 0.2
    return anim
  }

  playBonus() {
    let tl = gsap.timeline()
    this.fisher.play()
    tl.to(this, {
      bonus: 13,
      duration: 15,
      stagger: {
        onUpdate: () => {
          this.updateBonusLabel(this.bonus)
        }
      }
    })
    tl.to(this, {
      bonus: 58,
      duration: 4,
      stagger: {
        onUpdate: () => {
          this.updateBonusLabel(this.bonus)
        }
      }
    })
    tl.to(this, {
      bonus: 90,
      duration: 3,
      stagger: {
        onUpdate: () => {
          this.updateBonusLabel(this.bonus)
        }
      }
    })
  }

  updateBonusLabel(value) {
    this.bonusLabel.text = parseInt(value, 10) + "x"
  }

  async play() {
    gsap.to(this, {
      y: Config.height / 2,
    })
    await gsap

    this.playBonus()
  }
}
