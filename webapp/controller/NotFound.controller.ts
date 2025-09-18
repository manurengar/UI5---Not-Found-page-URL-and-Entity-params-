
import Event from "sap/ui/base/Event";
import BaseController from "./BaseController";
import UIComponent from "sap/ui/core/UIComponent";

/**
 * @namespace mrg.strada.controller
 */
export default class Main extends BaseController {
  private onNavToMain(oEvent: Event) {
    // Do not include on the history (4th parameter)
    (this.getOwnerComponent() as UIComponent).getRouter().navTo("RouteMain", undefined, undefined, true);
  }
}