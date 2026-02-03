import { Container, Sprite } from "pixi.js"

export default class DownloadScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    // this.addChild()
  }
}
