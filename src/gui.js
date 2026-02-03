import { Container, Graphics, Sprite, Text } from "pixi.js"
import Config from "./config"
import { gsap } from "gsap/gsap-core"
import { formatNumberWithCommas } from "./utils"

export default class GuiComponent extends Container {
  balanceValue = 0

  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.y = Config.height - 100

    this.leftCounter = this.createLabel("BALANCE")
    this.leftCounter.position.x = -600
    this.balanceValueLabel = this.createCounter("12,000 €")
    this.leftCounter.addChild(this.balanceValueLabel)
    this.balanceValueLabel.position.y = 20
    this.addChild(this.leftCounter)

    this.rightCounter = this.createLabel("BET")
    this.rightCounter.position.x = 600

    this.betValue = this.createCounter("100 €")
    this.betValue.position.y = 20
    this.rightCounter.addChild(this.betValue)
    this.addChild(this.rightCounter)

    this.animateBalanceTo(12100)
  }

  createLabel(text) {
    let counter = new Container()
    let counterLabel = new Text({
      text,
      style: {
        ...Config.fontStyles,
        fontSize: 28,
      },
      anchor: {
        x: 0.5,
        y: 0,
      }
    })
    counterLabel.position.y -= 70
    let background = new Graphics()
    background.roundRect(-(370/2), -80, 370, 110, 110)
      .fill(0x132227)
    background.roundRect(-(370/2), -80, 370, 110, 110).stroke({width: 4, color: "#92928d"})
    counter.addChild(background)
    counter.addChild(counterLabel)

    return counter
  }

  createCounter(text) {
    return new Text({
      text,
      style: {
        ...Config.fontStyles,
        fontSize: 48,
        fill: "0xfede00",
        fontWeight: "800",
        weight: 800,
      },
      anchor: {
        x: 0.5,
        y: 1,
      }
    })
  }

  setBalance(value) {
    this.balanceValue = value
    this.balanceValueLabel.text = this.formattedMoney(this.balanceValue)
  }

  formattedMoney(value) {
    return formatNumberWithCommas(parseInt(value, 10)) + " €"
    // return parseInt(value, 10) + " €"
  }

  async animateBalanceTo(value, duration=1.0) {
    if (this.balanceValue !== value) {
      // this.coinsAddSound.play()
    }

    await gsap.to(this, {
      balanceValue: value,
      duration,
    }).eventCallback("onUpdate", () => {
      this.balanceValueLabel.text = this.formattedMoney(this.balanceValue)
      this.emit("balanceUpdated")
    })
    // this.coinsAddSound.stop()
  }

  resize(data) {
    console.log("Gui.resize()", data)
    this.position.x = data.width / 2
  }
}
