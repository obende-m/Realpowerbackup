import type { Photo } from "./gallery";

/**
 * Licensed stock photography, used only where the company's own installation
 * photographs cannot show the subject. Supplied by the client from Unsplash
 * and used under the Unsplash License (free for commercial use; attribution
 * is not required but is recorded here and in docs/photo-credits.md).
 *
 * Originals are untouched in the client's own folder; the files here are
 * cropped and optimised copies.
 */
const s = (
  file: string,
  width: number,
  height: number,
  title: string,
  alt: string,
  credit: string,
): Photo & { credit: string } => ({
  src: `/images/stock/${file}.jpg`,
  width,
  height,
  category: "rooftop",
  title,
  alt,
  credit,
});

export const stock = {
  installerFittingPanel: s(
    "installer-fitting-panel",
    1440,
    1800,
    "Fitting a roof panel",
    "An installer lifting a solar panel into place on a tiled roof against a clear blue sky",
    "Bill Mead on Unsplash",
  ),
  solarFarm: s(
    "solar-farm-hillside",
    2200,
    1237,
    "Large ground-mounted array",
    "Long rows of ground-mounted solar panels running towards a wooded hillside",
    "Harisankar on Unsplash",
  ),
  linesmen: s(
    "linesmen-on-pylon",
    1200,
    1600,
    "Electrical line work",
    "Two linesmen silhouetted against a pale sky while working high on a steel transmission tower",
    "Kris Tian on Unsplash",
  ),
  rooftopSunset: s(
    "rooftop-array-sunset",
    2400,
    1028,
    "Commercial rooftop array at sunset",
    "A long commercial rooftop covered in solar panels, photographed as the sun sets behind distant trees",
    "Nuno Marques on Unsplash",
  ),
  aerialArrayRows: s(
    "aerial-array-rows",
    2200,
    1238,
    "Array rows from above",
    "An aerial view across long diagonal rows of solar panels covering a large site",
    "Bernd Dittrich on Unsplash",
  ),
  installerDrillingPanel: s(
    "installer-drilling-panel",
    1280,
    1600,
    "Fixing a panel down",
    "A gloved installer driving a screw into the frame of a solar panel in a close row of modules",
    "Markus Spiske on Unsplash",
  ),
  controlCabinet: s(
    "control-cabinet",
    2400,
    1030,
    "Electrical control cabinet",
    "The inside of an electrical control cabinet, with breakers, controllers and neatly run wiring looms",
    "Raymond Sime on Unsplash",
  ),
  inverterBatteryWall: s(
    "distribution-gear",
    1740,
    746,
    "Protection and distribution gear",
    "Wall-mounted isolators, breakers and distribution boxes on a finished installation",
    "Sergio Martins on Unsplash",
  ),
  groundArraySky: s(
    "ground-array-sky",
    2400,
    1030,
    "Ground-mounted array",
    "A row of ground-mounted solar panels on grass beneath a bright, cloud-scattered sky",
    "Sasun Bughdaryan on Unsplash",
  ),
  arrayRowsBlueSky: s(
    "array-rows-blue-sky",
    2200,
    1238,
    "Array rows under a blue sky",
    "Long parallel rows of ground-mounted solar panels receding towards trees under a blue sky",
    "American Public Power Association on Unsplash",
  ),
  panelsAgainstSky: s(
    "panels-against-sky",
    2400,
    1028,
    "Panels against the sky",
    "A close view along a row of solar panels angled towards a bright, lightly clouded sky",
    "Benjamin Jopen on Unsplash",
  ),
} as const;
