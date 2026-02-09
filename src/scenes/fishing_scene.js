import { AnimatedSprite, BlurFilter, Container, Graphics, Rectangle, Sprite, Text, Texture } from "pixi.js"
import Config from "../config"
import { gsap } from "gsap/gsap-core"
import Hook from "./hook";


export default class FishingScene extends Container {
  bonus = 1
  bonusLabel

  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.x = 0 //Config.width / 2
    this.position.y = -this.app.screen.height*2
    // this.position.y = -this.app.screenConfig.height*2
    this.background = new Sprite(this.assets.fishingBackground)
    this.background.anchor.set(0.5)
    this.background.scale.set(0.8)

    this.blur = new BlurFilter(0)
    this.blur.quality = 10
    this.filters = [this.blur]

    this.addChild(this.background)

    this.bonusContainer = this.createBonusLabel()
    this.addChild(this.bonusContainer)

    this.fisher = this.createFisher()
    this.fisher.position.x = -290
    this.fisher.position.y = -330
    this.addChild(this.fisher)

    this.helicopter = this.createHelicopter()
    this.helicopter.position.x = 200
    this.helicopter.position.y = -190
    this.helicopter.alpha = 0.2
    this.helicopter.scale.set(0.8)
    this.addChild(this.helicopter)

    this.helicopter2 = this.createHelicopter2()
    this.helicopter2.position.x = 700
    this.helicopter2.position.y = -200
    this.helicopter2.alpha = 0.2
    this.addChild(this.helicopter2)

    // Рыба
    let fishContainer = new Container({label: "FishContainer"})
    fishContainer.position.x = 0
    fishContainer.position.y = -100
    fishContainer.scale.set(0.8)
    let fishMask = new Graphics({label: "FishMask"})
    fishMask.circle(0, 0, 300).fill(0xffffff)
    // fishMask.alpha = 0.5
    // fishContainer.mask = fishMask
    fishContainer.addChild(fishMask)
    this.addChild(fishContainer)

    this.redFish = new Sprite(this.assets.theRedFish)
    this.redFish.angle = 90
    this.redFish.anchor.set(0.5)
    this.redFish.position.y = 550
    this.redFish.mask = fishMask
    fishContainer.addChild(this.redFish)

    let oskolkiLda = new Sprite(this.assets.oskolkiLda)
    oskolkiLda.scale.set(0.8)
    oskolkiLda.anchor.set(0.5)
    oskolkiLda.position.y = 300
    fishContainer.addChild(oskolkiLda)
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
      let frame = new Rectangle(i*w, 0, w, 512)
      let texture = new Texture({
        source: this.assets.fisherFrames,
        frame
      })
      frames.push(texture)
    }
    let anim = new AnimatedSprite(frames)
    anim.loop = false
    anim.animationSpeed = 0.5
    return anim
  }

  createHelicopter() {
    let frames = []
    let w = 512
    for(let i=0; i<14; i++) {
      let frame = new Rectangle(i*w, 0, w, 308)
      let texture = new Texture({
        source: this.assets.helicopterFrames,
        frame
      })
      frames.push(texture)
    }
    let anim = new AnimatedSprite(frames)
    anim.anchor.set(0.5)
    anim.scale.set(1)
    anim.loop = false
    anim.animationSpeed = 0.1
    this.helicopterOneHook = new Hook({assets: this.assets})
    this.helicopterOneHook.position.y = 50
    anim.addChild(this.helicopterOneHook)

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
    anim.anchor.set(0.5)
    anim.animationSpeed = 0.2

    this.helicopterTwoHook = new Hook({assets: this.assets})
    this.helicopterTwoHook.position.y = 80
    anim.addChild(this.helicopterTwoHook)

    return anim
  }

  updateBonusLabel(value) {
    this.bonusLabel.text = parseInt(value, 10) + "x"
  }

  async play() {
    // Появление сцены
    let tl = gsap.timeline()
    tl.to(this, {
      y: 0,
      duration: 1.5,
    })
    await tl

    await this.playFisher()
    await this.playHelicopter1()
    await this.playHelicopter2()
    // await this.playBonus()

    this.emit("finished")
    await gsap.to(this.blur, {
      strength: 20
    })
  }

  async playHelicopter1() {
    let tl = gsap.timeline()

    // вертолёт взлетает
    tl.to(this.helicopter, {
      alpha: 1,
      duration: 0.25,
    })

    tl.to(this.helicopter, {
      y: this.helicopter.position.y - 250,
      x: this.helicopter.position.x - 200,
      duration: 2,
      stagger: {
        onStart: () => {
          this.helicopter.play()
        },
        onComplete: () => {
          this.helicopterOneHook.playDown(0.5, 500)
        }
      }
    }, 0.25)

    // рыбу вытаскивает
    tl.to(this.redFish, {
      y: this.redFish.position.y - 200,
      duration: 1.5,
      delay: 0.6,
      stagger: {
        onStart: () => {
          this.helicopterOneHook.playUp(1.5, 300)
        }
      }
    })

    // рыба срывается
    tl.to(this.redFish, {
      y: this.redFish.position.y - 150,
      duration: 0.5,
      stagger: {
        onStart: () => {
          this.helicopterOneHook.playUp(0.25)
        }
      }
    })

    // улетает
    tl.to(this.helicopter, {
      y: -1000,
      duration: 2,
      delay: 0.2,
    })

    await tl
  }

  async playHelicopter2() {
    let tl = gsap.timeline()
    // вертолёт взлетает
    tl.to(this.helicopter2, {
      alpha: 1,
      duration: 0.25,
    })

    tl.to(this.helicopter2.scale, {
      x: 1,
      y: 1,
      duration: 0.5,
    })

    tl.to(this.helicopter2, {
      y: this.helicopter2.position.y - 250,
      duration: 2,
      stagger: {
        onStart: () => {
          this.helicopter2.play()
        },
      }
    })

    // вертик летит к рыбе
    tl.to(this.helicopter2, {
      x: this.helicopter2.position.x - 700,
      duration: 2,
      stagger: {
        onComplete: () => {
          this.helicopterTwoHook.playDown(0.5, 270)
        }
      }
    })

    // рыбу вытаскивает
    tl.to(this.redFish, {
      y: this.redFish.position.y - 200,
      duration: 1.5,
      delay: 0.6,
      stagger: {
        onStart: () => {
          this.helicopterTwoHook.playUp(1.5, 90)
        },
        onComplete: () => {
          this.helicopterTwoHook.playUp(0.15, 0)
        }
      }
    })

    // рыба срывается
    tl.to(this.redFish, {
      y: this.redFish.position.y - 150,
      duration: 0.5,
    })

    // улетает
    tl.to(this.helicopter2, {
      y: -2000,
      duration: 3,
      delay: 0.25,
    })
    await tl
  }

  async playFisher() {
    this.fisher.play()
    let tl = gsap.timeline()

    tl.to(this, {
      bonus: 13,
      duration: 1.9,
      stagger: {
        onUpdate: () => {
          this.updateBonusLabel(this.bonus)
        }
      }
    }, 0)

    // рыбу вытаскивает рыбак
    tl.to(this.redFish, {
      y: this.redFish.position.y - 200,
      duration: 1.5
    }, 0)

    // рыба срывается
    tl.to(this.redFish, {
      y: this.redFish.position.y - 150,
      duration: 0.5
    })

    await tl
  }

  async playBonus() {
    let tl = gsap.timeline()
    // this.fisher.play()
    tl.to(this, {
      bonus: 13,
      duration: 2,
      stagger: {
        onUpdate: () => {
          this.updateBonusLabel(this.bonus)
        }
      }
    })
    tl.to(this, {
      bonus: 58,
      delay: 2,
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

    await tl
  }

  resize(data) {
    this.scale.set(data.scaleContain)
    let posY = (this.app.screen.height * 0.4) / data.scaleContain

    if(data.isPortrait) {
      this.scale.set(data.scaleCover)
      posY = (this.app.screen.height * 0.4) / data.scaleCover
    }

    this.bonusContainer.position.y = posY
  }
}
