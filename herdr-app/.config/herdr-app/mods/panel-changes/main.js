// A key that opens the side panel on Changes (again: closes it), like the Changes
// button in the tabs bar. `mod.open:panel-changes` shows this mod as a 1x1
// overlay; it acts at once and closes itself, so nothing is drawn.

import { View, div } from "gpui-kit";
import { props, run, closeOverlay, layout } from "herdr";

const CHILD = "changes";

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

export default class PanelChanges extends View {
  init() {
    const panel = find(layout(), "panel");
    const body = find(layout(), "panel-body");
    if (panel && !panel.hidden && body?.active === CHILD) run("layout.hide", { id: "panel" });
    else {
      run("layout.select", { stack: "panel-body", child: CHILD });
      run("layout.show", { id: "panel" });
    }
    const overlay = props()?.overlay;
    if (overlay) closeOverlay(overlay);
  }

  render() {
    return div().id("panel-changes").size_full();
  }
}
