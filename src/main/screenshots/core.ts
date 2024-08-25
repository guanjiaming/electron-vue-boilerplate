import {screen} from "electron";
function getDisplay() {
    const allDisplays = screen.getAllDisplays();
    if (allDisplays.length > 1) {
        const point = screen.getCursorScreenPoint();
        const {id, bounds, scaleFactor} = screen.getDisplayNearestPoint(point);

        console.log(bounds);

        return  {
            id,
            x: Math.floor(bounds.x),
            y: Math.floor(bounds.y),
            width: Math.floor(bounds.width),
            height: Math.floor(bounds.height),
            scaleFactor,
        };
    }


}

