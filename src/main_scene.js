import { Container, Text } from "pixi.js"
import DownloadScene from "./scenes/download_scene"
import LogoScene from "./scenes/logo_scene"
import FishingScene from "./scenes/fishing_scene"
import RedFishScene from "./scenes/red_fish_scene"
import WheelScene from "./scenes/wheel_scene"
import WinScene from "./scenes/win_scene"

export default class MainScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    // scene 1
    this.wheelScene = new WheelScene({ ...props})
    this.wheelScene.on("wheelStopped", () => {
      this.emit("wheelStopped")
      this.wheelStopped()
    })
    this.addChild(this.wheelScene)

    // DEBUG
    // this.wheelScene.visible = false

    // scene 2
    this.logoScene = new LogoScene({ ...props})
    this.addChild(this.logoScene)
    this.logoScene.on("finished", () => {
      this.emit("logoStopped")
      this.wheelScene.visible = false
      this.logoStopped()
    })

    // DEBUG
    // this.logoScene.visible = false

    // scene 3
    this.redFishScene = new RedFishScene({ ...props})
    this.addChild(this.redFishScene)

    this.redFishScene.on("away", () => {
      console.log("MainScene.redFishSceneFinished")
      this.fishingScene.play()
    })

    // DEBUG
    // this.redFishScene.visible = false


    // scene 4
    this.fishingScene = new FishingScene({ ...props})
    this.fishingScene.on("finished", () => {
      console.log("Fishing finished")
      this.winScene.play()
    })
    // DEBUG
    // this.fishingScene.play()
    // this.fishingScene.visible = false

    this.addChild(this.fishingScene)

    // this.fishingScene.play()
    // scene 5
    this.winScene = new WinScene({ ...props})

    // DEBUG
    // this.winScene.visible = false
    // this.winScene.play()

    this.winScene.on("finished", () => {
      this.emit("hideGui")
      this.downloadScene.play()
    })
    this.addChild(this.winScene)

    // scene 6
    this.downloadScene = new DownloadScene({ ...props})

    // DEBUG
    // this.downloadScene.visible = false
    // this.emit("hideGui")
    // this.downloadScene.play()

    this.addChild(this.downloadScene)
  }

  wheelStopped() {
    console.log("MainScene: wheel stopped")
    this.logoScene.play()
  }

  logoStopped() {
    console.log("IceFishing logo animation stopped")
    this.redFishScene.play()
  }

  resize(data) {
    console.log("MainScene resize()", data)
  }
}
