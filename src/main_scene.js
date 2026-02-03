import { Container } from "pixi.js"
import DownloadScene from "./scenes/download_scene"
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
      this.wheelStopped()
    })
    this.addChild(this.wheelScene)

    // scene 2
    this.logoScene = new DownloadScene({ ...props})
    this.addChild(this.logoScene)

    // scene 3
    this.redFishScene = new RedFishScene({ ...props})
    this.addChild(this.redFishScene)

    // scene 4
    this.fishingScene = new FishingScene({ ...props})
    this.addChild(this.fishingScene)

    // scene 5
    this.winScene = new WinScene({ ...props})
    this.addChild(this.winScene)

    // scene 6
    this.downloadScene = new DownloadScene({ ...props})
    this.addChild(this.downloadScene)
  }

  wheelStopped() {
    console.log("MainScene: wheel stopped")
  }

  resize(data) {
    console.log("MainScene resize()", data)
  }
}
