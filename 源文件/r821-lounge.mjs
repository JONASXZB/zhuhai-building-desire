import * as T from 'three';
import * as K from './r81-kit.mjs';
import {light} from './office-components.mjs';

// Guest amenities in retained open zones. All positions are world X/Z metres;
// Y is local to the existing 21F floor. No new wall, shaft or structural opening.
export function guestAmenities(plan) {
  const root = K.group(null, 'A2_21F_R821_Guest_Amenities');
  root.userData = {r821: true, tower: 'A2', floor: 21};
  const assets = [];
  function add(id, zone, build, options = {}) {
    const g = K.group(root, id, options.category || 'furniture');
    g.userData = {...g.userData, assetId: id, zoneId: zone, r821: true, ...options};
    build(g);
    assets.push(g);
    return g;
  }
  function desk(g, x, z) {
    K.box(g, 'Shared guest writing surface', K.KIT.ash, x, .77, z, 2.5, .065, .78);
    for (const dx of [-1.0, 1.0]) K.box(g, 'Desk pedestal', K.KIT.ivory, x + dx, .38, z, .08, .76, .63);
    for (const dx of [-.68, .68]) {
      K.chair(g, x + dx, z + .95, 0);
      K.box(g, 'Guest power and USB position', K.KIT.silver, x + dx, .812, z - .2, .18, .025, .08);
      K.box(g, 'Reading book', K.KIT.teal, x + dx, .814, z, .3, .025, .23);
    }
  }
  function library(g, x, z, rotation = 0, width = 2.8) {
    const shelf = K.group(g, 'Curated art and travel library');
    shelf.position.set(x, 0, z); shelf.rotation.y = rotation;
    K.box(shelf, 'Walnut library back', K.KIT.ash, 0, .92, .22, width, 1.8, .055);
    for (const dx of [-width / 2, width / 2]) K.box(shelf, 'Library side', K.KIT.ash, dx, .92, 0, .05, 1.8, .5);
    for (const y of [.12, .58, 1.04, 1.5]) {
      K.box(shelf, 'Library shelf', K.KIT.ash, 0, y, 0, width, .045, .5);
      for (let i = 0; i < 14; i++) {
        const h = .24 + (i % 3) * .045;
        K.box(shelf, 'Art / local culture book', [K.KIT.ivory, K.KIT.teal, K.KIT.ash][i % 3], -width * .43 + i * width * .061, y + .025 + h / 2, 0, .085, h, .28);
      }
    }
  }
  for (const z of [-4.2, 4.2]) add('READING_LOUNGE_' + (z < 0 ? 'N' : 'S'), 'WEST', g => K.lounge(g, 50, z), {seats: 4});
  for (const z of [-8.2, 8.2]) add('GUEST_DESK_W_' + (z < 0 ? 'N' : 'S'), 'WEST', g => desk(g, 50, z), {seats: 2});
  for (const z of [-4.6, 4.6]) add('ART_LIBRARY_' + (z < 0 ? 'N' : 'S'), 'WEST', g => library(g, 52.7, z, Math.PI / 2, 2.4));
  for (const z of [-5.5, 5.5]) add('GUEST_DESK_E_' + (z < 0 ? 'N' : 'S'), 'EAST', g => desk(g, 78.6, z), {seats: 2});
  for (const z of [-4.2, 4.2]) add('QUIET_LOUNGE_' + (z < 0 ? 'N' : 'S'), 'EAST', g => K.lounge(g, 81.6, z), {seats: 4});
  add('EAST_LIBRARY', 'EAST', g => library(g, 83.1, 0, Math.PI / 2, 2.8));
  add('CONCIERGE_CONSULTATION', 'NORTH', g => K.lounge(g, 56.9, -14), {seats: 4});
  add('ARRIVAL_WAITING', 'NORTH', g => K.lounge(g, 62.8, -13.4), {seats: 4});
  add('LUGGAGE_STORAGE', 'NORTH', g => {
    K.cabinet(g, 'Supervised luggage lockers', 71, -16.2, 3.2, .65, 1.8);
    for (const x of [69.9, 71, 72.1]) {
      K.box(g, 'Luggage compartment seam', K.KIT.silver, x, .95, -16.55, .012, 1.5, .015);
      K.box(g, 'Lock / locker identification', K.KIT.silver, x + .3, 1.1, -16.56, .08, .12, .025);
    }
  });
  add('HOTEL_ART_WALL', 'NORTH', g => {
    K.box(g, 'Light mineral art wall; nonstructural', K.KIT.ivory, 65, 1.4, -17.5, 5.2, 2.7, .15);
    for (let i = 0; i < 5; i++) {
      const panel = K.box(g, 'Matte tidal relief', i % 2 ? K.KIT.teal : K.KIT.ash, 63.3 + i * .85, 1.52 + (i % 2) * .25, -17.4, .62, 1.13, .06);
      panel.rotation.z = (i - 2) * .07;
    }
    K.sign(g, 'STILLWAVE / SKY CONCIERGE', 65, -17.39, 2.47, 4.7);
  });
  add('TEA_COFFEE_BAR', 'SOUTH', g => K.coffeeBar(g, 64, 15.75, 4.4));
  add('TEA_BACKBAR', 'SOUTH', g => {
    K.cabinet(g, 'Clean cups / tea storage', 64, 17.65, 4.4, .24, 1.35);
    for (let i = 0; i < 10; i++) {
      K.cyl(g, 'Tea jar', K.KIT.ivory, 62.6 + i * .3, 1.47, 17.65, .07, .23);
      K.box(g, 'Tea selection label', K.KIT.teal, 62.6 + i * .3, 1.48, 17.573, .07, .08, .012);
    }
  });
  add('SOUTH_QUIET_LOUNGE', 'SOUTH', g => K.lounge(g, 70.3, 13.5), {seats: 4});
  add('GUEST_WATER_POINT', 'SOUTH', g => {
    K.cabinet(g, 'Filtered water station', 71.8, 16.1, 1.2, .5, .88);
    K.box(g, 'Water dispenser', K.KIT.silver, 71.8, 1.17, 16.1, .46, .5, .36);
    K.cyl(g, 'Glass / drip tray', K.KIT.ivory, 71.8, .96, 15.91, .1, .04);
  });
  for (const [i, x, z, zone] of [[1,48.3,-16,'WEST'],[2,48.3,16,'WEST'],[3,52.7,-10.8,'WEST'],[4,52.7,10.8,'WEST'],[5,82.5,-8,'EAST'],[6,82.5,8,'EAST']])
    add('PLANT_' + i, zone, g => K.plant(g, x, z));
  for (const [x, z] of [[50,-13],[50,-8.2],[50,-4.2],[50,4.2],[50,8.2],[50,13],[78.6,-5.5],[78.6,5.5],[81.6,-4.2],[81.6,4.2],[56.9,-14],[62.8,-13.4],[67,-14],[64,15.75],[56.8,13.7],[70.3,13.5]])
    light(plan, root, x, z, 1.6, 0, true);
  return {root, assets};
}
