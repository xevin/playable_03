import { Container, Sprite } from "pixi.js"

export default class LogoScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    // this.addChild()
  }
}
