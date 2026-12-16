// The designed differences, one list per carriage. Coordinates are in scene space (544x442);
// the painters read the same ids through their `twin` flag, so a hit circle always sits on the
// thing that actually changed. Labels are written for the found log: what the twin got wrong.
export const DIFFERENCES = {
  sleeper: [
    { id: 'moon',    x: 322, y: 74,  r: 36, label: 'The moon has vanished from the window' },
    { id: 'blanket', x: 104, y: 152, r: 44, label: 'The top bunk blanket turned teal' },
    { id: 'cat',     x: 118, y: 322, r: 38, label: 'The sleeping cat is gone from the bunk' },
    { id: 'poster',  x: 478, y: 152, r: 38, label: 'The poster sun became a crescent moon' },
    { id: 'clock',   x: 406, y: 302, r: 34, label: 'The alarm clock reads a different time' },
    { id: 'case',    x: 452, y: 74,  r: 40, label: 'The top suitcase changed colour' },
    { id: 'teapot',  x: 470, y: 334, r: 36, label: 'The teapot lost its curl of steam' },
    { id: 'slipper', x: 252, y: 408, r: 38, label: 'One slipper of the pair is missing' },
  ],
  dining: [
    { id: 'menu',    x: 272, y: 104, r: 42, label: 'A line vanished from the menu board' },
    { id: 'lamp',    x: 272, y: 40,  r: 34, label: 'The middle hanging lamp is dark' },
    { id: 'candle',  x: 108, y: 252, r: 34, label: 'The left table candle is missing' },
    { id: 'cup',     x: 452, y: 270, r: 36, label: 'An extra cup appeared on the right table' },
    { id: 'roses',   x: 272, y: 306, r: 36, label: 'The roses turned from red to yellow' },
    { id: 'bread',   x: 386, y: 344, r: 36, label: 'A bread roll is missing from the basket' },
    { id: 'clock',   x: 66,  y: 78,  r: 34, label: 'The dining clock shows another time' },
    { id: 'picture', x: 480, y: 122, r: 38, label: 'The framed picture changed its scene' },
    { id: 'village', x: 92,  y: 206, r: 40, label: 'One more village window is lit' },
    { id: 'bottle',  x: 478, y: 352, r: 36, label: 'The bottle left the waiter trolley' },
  ],
  observation: [
    { id: 'star',    x: 118, y: 66,  r: 36, label: 'The brightest star is missing' },
    { id: 'signal',  x: 454, y: 156, r: 34, label: 'The signal light turned from green to red' },
    { id: 'scope',   x: 168, y: 264, r: 42, label: 'The telescope lens turned violet' },
    { id: 'globe',   x: 448, y: 292, r: 38, label: 'The globe continents changed colour' },
    { id: 'book',    x: 494, y: 238, r: 36, label: 'A red book is missing from the shelf' },
    { id: 'horn',    x: 396, y: 306, r: 40, label: 'The gramophone horn turned crimson' },
    { id: 'queen',   x: 272, y: 354, r: 36, label: 'The chess queen has walked away' },
    { id: 'palm',    x: 58,  y: 398, r: 38, label: 'The palm pot changed colour' },
    { id: 'lantern', x: 88,  y: 40,  r: 32, label: 'The left lantern is unlit' },
    { id: 'map',     x: 272, y: 196, r: 40, label: 'A station dot vanished from the route map' },
    { id: 'cushion', x: 182, y: 362, r: 38, label: 'The armchair cushion lost its stripes' },
    { id: 'snow',    x: 342, y: 112, r: 38, label: 'The mountain lost its snowcap' },
  ],
};
export const diffCount = id => DIFFERENCES[id].length;
