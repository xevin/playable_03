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

    this.labelsContainer = new Container({label: "BottomContainer"})

    this.leftCounter = this.createLabel("BALANCE")
    this.leftCounter.position.x = -650
    this.balanceValueLabel = this.createCounter("12,000 €")
    this.leftCounter.addChild(this.balanceValueLabel)
    this.balanceValueLabel.position.y = 35
    this.addChild(this.leftCounter)

    this.rightCounter = this.createLabel("BET")
    this.rightCounter.position.x = 650

    this.betValue = this.createCounter("100 €")
    this.betValue.position.y = 35
    this.rightCounter.addChild(this.betValue)
    this.addChild(this.rightCounter)

    let chipsContainer = new Container()

    let chipsContainerMask = new Graphics()
    chipsContainerMask.roundRect(-(370/2) -2, -62, 374, 104, 110)
      .fill(0xFFFFFF)
    chipsContainerMask.alpha = 0.3
    chipsContainer.mask = chipsContainerMask
    chipsContainer.addChild(chipsContainerMask)

    let redChips = new Sprite(this.assets.chipsRed)
    redChips.scale.set(0.45)
    redChips.anchor.set(0.5)
    redChips.position.x = -170
    redChips.position.y = 0
    chipsContainer.addChild(redChips)

    let greenChips = new Sprite(this.assets.chipsGreen)
    greenChips.scale.set(0.45)
    greenChips.anchor.set(0.5)
    greenChips.position.x = -122
    greenChips.position.y = 42
    chipsContainer.addChild(greenChips)

    this.rightCounter.addChild(chipsContainer)

    // this.animateBalanceTo(12100)

    this.redFishSquare = new Sprite(this.assets.fishRedSquare)
    this.redFishSquare.anchor.set(0.5)
    this.redFishSquare.scale.set(0.47)

    this.redFishSquare.position.x = 0
    this.redFishSquare.position.y = -480
    this.redFishSquare.angle = 30
    this.redFishSquare.visible = false

    this.addChild(this.redFishSquare)

    if (AD_NETWORK && AD_NETWORK === "ironsource") {
      let disclaimerText = new Text({
        text: "For illustrative purposes only",
        style: {
          align: "center",
        },
        anchor: {
          x: 0.5,
          y: 0,
        }
      })
      disclaimerText.position.y = 60
      this.addChild(disclaimerText)
    }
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
    counterLabel.position.y -= 50
    let background = new Graphics()
    background.roundRect(-(370/2), -60, 370, 100, 110)
      .fill(0x132227)
    background.roundRect(-(370/2), -60, 370, 100, 110).stroke({width: 5, color: "#92928d"})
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

  async playRedFishSquare() {
    console.log("GUI.playRedFishSquare")
    let tl = gsap.timeline()
    this.redFishSquare.visible = true
    tl.to(this.redFishSquare, {
      x: -720,
      y: -200,
      angle: 0,
      duration: 1.4,
    })
  }

  async playAfterRedFish() {
    // this.labelsContainer.visible
  }

  async playHide() {
    gsap.to(this, {
      alpha: 0,
    })
  }

  resize(data) {
    // console.log("Gui.resize()", data)
    this.position.x = Config.width / 2
    this.position.y = Config.height - 100
  }
}
