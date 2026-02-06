import { Graphics } from "pixi.js"

export default class Circle extends Graphics {
  constructor(props) {
    super(props)

    this.circle(props.x, props.y, props.radius)
    return this
  }
}
