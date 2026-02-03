import { Container, Sprite } from "pixi.js"
import DownloadScene from "./scenes/download_scene"
import FishingScene from "./scenes/fishing_scene"
import RedFishScene from "./scenes/red_fish_scene"
import RouletteScene from "./scenes/roulette_scene"
import WinScene from "./scenes/win_scene"

export default class MainScene extends Container {
  constructor(props) {
    super()
    this.app = props.app
    this.assets = props.assets

    // scene 1
    this.rouletteScene = new RouletteScene({ ...props})
    this.addChild(this.rouletteScene)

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

  resize(data) {
    console.log("MainScene resize()", data)
  }
}
