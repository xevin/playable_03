import { Container, Sprite, Graphics, FillGradient, Text } from "pixi.js"
import { gsap } from "gsap/gsap-core"
import { createCircle, formatNumberWithCommas } from "../utils"
import { Howl } from "howler"
import { sounds } from "../assets"

export default class Phone extends Container {
  balanceValue = 0

  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    this.position.y = 250

    this.notifySound = new Howl({
      src: sounds.phoneAppInsideNotify
    })

    // что-то
    let scale = 1.5

    this.content = new Container({label: "Content"})
    this.addChild(this.content)

    let mask = new Graphics({label: "PhoneMask"})
    mask.roundRect(-205 * scale, -444 * scale , 410 * scale, 888 * scale, 50)
      .fill(0xffffff)
    mask.alpha = 0.5
    this.addChild(mask)
    this.content.mask = mask

    this.content.addChild(new Sprite({
      texture: this.assets.iconShuffle,
      x: 150
    }))

    const backgroundGradient = new FillGradient({
      type: "linear",
      end: { x: 0, y: 1 },
      colorStops: [
        { offset: 0, color: 0x4667c3, alpha: 1 },
        { offset: 0.5, color: 0x06105e, alpha: 1 },
        { offset: 0.8, color: 0x020715, alpha: 1 }
      ]
    })
    let background = new Graphics({label: "PhoneMask"})
    background.rect(-205 * scale, -444 * scale, 410 * scale, 888 * scale)
      .fill(backgroundGradient)

    this.content.addChild(background)
    let phone = new Sprite({
      texture: this.assets.phone,
      anchor: 0.5,
      scale,
    })
    this.addChild(phone)

    this.content.addChild(this.createTopPanel())
    this.content.addChild(this.createMainPanel())
    this.content.addChild(this.createBottomPanel())
  }

  createBottomPanel() {
    let container = new Container()

    let w = 600
    let rectBg = new Graphics()
    rectBg.roundRect(w/-2, -20, w, 700, 45)
    rectBg.fill(0x1c1d2d)
    container.addChild(rectBg)

    let handlerRect = new Graphics()
    handlerRect.roundRect(-40, 0, 80, 7)
    handlerRect.fill(0xFFFFFF)
    handlerRect.alpha = 0.65

    container.addChild(handlerRect)

    this.oldNotifyList = new Container()
    let fishingNoty1 = this.createNotify(
      "ICE Fishing LIVE",
      "now",
      "-20.00 €",
      0xdddddd
    )
    fishingNoty1.position.y = 50
    this.oldNotifyList.addChild(fishingNoty1)
    fishingNoty1.addChild(new Sprite({
      texture: this.assets.downloadLogo,
      scale: 0.12,
      x: -220,
      y: 30,
      anchor: 0.5
    }))

    let fishingNoty2 = this.createNotify(
      "Street Food",
      "Yesterday, 13:55",
      "-105.00 €",
      0x43489f
    )
    fishingNoty2.position.y = 200
    this.oldNotifyList.addChild(fishingNoty2)
    fishingNoty2.addChild(new Sprite({
      texture: this.assets.iconFood,
      scale: 0.7,
      x: -220,
      y: 30,
      anchor: 0.5
    }))
    container.addChild(this.oldNotifyList)

    this.newNotify = this.createNotify(
      "ICE Fishing LIVE",
      "now",
      "+12,100.00 €",
      0xdddddd
    )
    this.newNotify.alpha = 0
    this.newNotify.scale.set(0)
    this.newNotify.position.y = 50
    this.addChild(this.newNotify)
    this.newNotify.addChild(new Sprite({
      texture: this.assets.downloadLogo,
      scale: 0.12,
      x: -220,
      y: 30,
      anchor: 0.5
    }))
    container.addChild(this.newNotify)

    return container
  }

  createNotify(text, dateText, value, iconColor=0xffffff) {
    let container = new Container()

    let date = new Text({
      text: dateText,
      style: {
        fill: 0xaaaaaa,
        fontSize: 24,
      },
      anchor: {
        x: 0,
        y: 0.5
      },
      x: -155,
      y: 50,
    })
    container.addChild(date)

    let label = new Text({
      text: text,
      style: {
        fill: "white",
        // fontWeight: "600",
        align: "left",
        fontSize: 32,
      },
      anchor: {
        x: 0,
        y: 0.5
      },
      x: -155,
      y: 10,
    })
    container.addChild(label)

    let balanceColor = value.startsWith("+") ? 0x30b829 : "red"

    let balance = new Text({
      text: value,
      style: {
        fill: balanceColor,
        fontWeight: "600",
        align: "right",
        fontSize: 32,
      },
      anchor: {
        x: 1,
        y: 0.5
      },
      x: 280,
      y: 20,
    })
    container.addChild(balance)

    let _icon = createCircle(-220, 30, 50, iconColor)
    container.addChild(_icon)

    return container
  }

  createIcon(texture, scale=0.3) {
    let container = new Container({label: "Icon"})
    let background = new Graphics({label: "iconCircle"})
    background.circle(0, 0, 100*scale)
      .fill("white")
    background.alpha = 0.5
    container.addChild(background)

    let icon = new Sprite({
      texture,
      anchor: 0.5,
      scale,
    })
    container.addChild(icon)
    return container
  }

  createTopPanel() {
    let container = new Container({label: "TopPanel"})
    container.position.y = -550

    let graphIcon = this.createIcon(this.assets.iconChart)
    graphIcon.position.x = 185
    let cardIcon = this.createIcon(this.assets.iconCard)
    cardIcon.position.x = 260

    let searchPanel = new Graphics()
    searchPanel.roundRect(-210, -30, 350, 200*0.3, 50)
      .fill(0xffffff)
    searchPanel.alpha = 0.4
    container.addChild(searchPanel)

    let ppIcon = new Graphics()
    ppIcon.circle(-260, 0, 100*0.3)
      .fill(0xddffdd)
    ppIcon.alpha = 0.6
    container.addChild(ppIcon)
    let ppIconText = new Text({
      text: "PP",
      style: {
        align: "center",
        fill: 0xffffff,
        fontSize: 32,
      },
      anchor: 0.5,
      x: -260,
    })
    container.addChild(ppIconText)

    let searchText = new Text({
      text: "Search",
      style: {
        align: "left",
        fill: 0xFFFFFF,
        fontSize: 30,
      },
      anchor: 0.5,
      x: -95,
      alpha: 0.5,
    })
    container.addChild(searchText)
    container.addChild(new Sprite({
      texture: this.assets.iconSearch,
      anchor: 0.5,
      scale: {
        x: -0.3,
        y: 0.3,
      },
      x: -175,
      alpha: 0.5
    }))
    container.addChild(graphIcon)
    container.addChild(cardIcon)

    return container
  }

  createMainPanel() {
    let container = new Container({label: "MainPanel"})
    container.position.y = -400
    let title = new Text({
      text: "Personal · EUR",
      style: {
        fill: 0xffffff,
        align: "center",
      },
      anchor: 0.5,
    })
    container.addChild(title)

    this.balance = new Text({
      text: "16",
      style: {
        fill: 0xffffff,
        align: "right",
        fontSize: 90,
        fontWeight: 600,
      },
      anchor: 0.5,
      y: 105,
      x: -80,
    })
    container.addChild(this.balance)

    this.balanceCents = new Text({
      text: ". 00 EUR",
      style: {
        fill: 0xffffff,
        align: "left",
        fontSize: 32,
      },
      anchor: 0.5,
      y: 125,
      x: 35,
    })
    container.addChild(this.balanceCents)

    let accountsY = 240
    let accountsText = new Text({
      text: "Accounts",
      style: {
        fill: 0xffffff,
        align: "center",
        // fontSize: 20,
      },
      anchor: 0.5,
      y: accountsY
    })
    container.addChild(accountsText)
    let accountsBackground = new Graphics()
    accountsBackground.roundRect(-100, accountsY - 30, 200, 60, 60)
    accountsBackground.fill(0xffffff)
    accountsBackground.alpha = 0.5
    container.addChild(accountsBackground)

    let circle1 = createCircle(0, 170, 5, 0xffffff)
    container.addChild(circle1)

    let circle2 = createCircle(-25, 170, 9, 0xffffff)
    container.addChild(circle2)

    let circle3 = createCircle(25, 170, 5, 0xffffff)
    container.addChild(circle3)

    return container
  }

  async playBalance() {
    gsap.to(this, {
      balanceValue: 12116,
      duration: 1,
      stagger: {
        onUpdate: () => {
          this.balance.text = formatNumberWithCommas(parseInt(this.balanceValue, 10))
        }
      }
    })
    gsap.to(this.balanceCents, {
      x: this.balanceCents.position.x + 85
    })
    await gsap
  }

  async playNotify() {
    let tl = gsap.timeline()

    let duration = 0.7
    tl.to(this.oldNotifyList, {
      y: this.oldNotifyList.position.y + 160,
      duration,
      ease: "power4.out",
    })

    tl.to(this.newNotify, {
      alpha: 1,
      duration: 0.8,
    }, duration-0.3)

    tl.to(this.newNotify.scale, {
      x: 1,
      y: 1,
      duration: 0.8,
      ease: "elastic.out(1,0.5)",
      stagger: {
        onStart: () => {
          this.notifySound.play()

          setTimeout(() => {
            this.playBalance()
          }, 250)
        }
      }
    }, duration-0.3)

    await tl
  }
}
