import { Container, Text } from "pixi.js"
import Circle from "./components/circle"
import DownloadScene from "./scenes/download_scene"
import LogoScene from "./scenes/logo_scene"
import FishingScene from "./scenes/fishing_scene"
import RedFishScene from "./scenes/red_fish_scene"
import WheelScene from "./scenes/wheel_scene"
import WinScene from "./scenes/win_scene"
import Config from "./config"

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

    // scene 2
    this.logoScene = new LogoScene({ ...props})
    this.addChild(this.logoScene)
    this.logoScene.on("finished", () => {
      this.emit("logoStopped")
      this.wheelScene.visible = false
      this.logoStopped()
    })

    // scene 3
    this.redFishScene = new RedFishScene({ ...props})
    this.addChild(this.redFishScene)

    this.redFishScene.on("away", () => {
      console.log("MainScene.redFishSceneFinished")
      this.fishingScene.play()
    })


    // scene 4
    this.fishingScene = new FishingScene({ ...props})
    this.fishingScene.on("finished", () => {
      this.winScenePlay()
    })
    this.addChild(this.fishingScene)

    // scene 5
    this.winScene = new WinScene({ ...props})
    this.winScene.on("finished", () => {
      this.emit("hideGui")
      this.downloadScene.play()
    })
    this.addChild(this.winScene)

    // scene 6
    this.downloadScene = new DownloadScene({ ...props})
    this.addChild(this.downloadScene)


    // DEBUG
    // this.wheelScene.visible = false
    // this.logoScene.visible = false
    // this.redFishScene.visible = false
    // this.fishingScene.visible = false
    // this.winScene.visible = false
    // this.downloadScene.visible = false
    // this.winScene.play()

    // this.fishingScene.play()
    // setTimeout(() => {
    //   this.winScenePlay()
    // }, 100)

    // this.emit("hideGui")
    // this.downloadScene.play()

  }

  wheelStopped() {
    console.log("MainScene: wheel stopped")
    this.logoScene.play()
  }

  logoStopped() {
    console.log("IceFishing logo animation stopped")
    this.redFishScene.play()
  }

  winScenePlay() {
    console.log("win scene play")
    this.winScene.play()
    setTimeout(() => {
      this.emit("updateBalance", 12100)
    }, 1000)
  }

  resize(data) {
    console.log("MainScene resize()", data)

    // let scale = data.scaleContain
    // this.scale.set(scale)
    this.position.x = data.width / 2
    this.position.y = data.height / 2

    this.wheelScene.resize(data)
    // this.wheelScene.visible = false
  }
}
