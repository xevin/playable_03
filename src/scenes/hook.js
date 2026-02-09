import { Container, Graphics, Sprite } from "pixi.js"
import { gsap } from "gsap/gsap-core"

export default class Hook extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    let mask = new Graphics()
    mask.rect(-25, 0, 50, 860)
    mask.fill(0x00FFFF)
    this.mask = mask
    this.addChild(mask)

    this.hookContainer = new Container()
    let hook = new Sprite({
      texture: this.assets.hook,
      anchor: 0.5,
      scale: 0.8,
    })
    this.hookContainer.addChild(hook)
    this.addChild(this.hookContainer)
    let line = new Graphics()
    let lineWidth = 8
    line.rect(-lineWidth/2, -800-30, lineWidth, 800)
    line.fill(0x260f03)
    this.hookContainer.addChild(line)
  }

  async playDown(duration, length=800) {
    let tl = gsap.timeline()

    await tl.to(this.hookContainer, {
      y: this.hookContainer.position.y + length,
      duration,
    })
  }

  async playUp(duration, length=0) {
    let tl = gsap.timeline()

    await tl.to(this.hookContainer, {
      y: length,
      duration,
    })
  }
}
