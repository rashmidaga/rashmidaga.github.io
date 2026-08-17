// ---------------------------------------------------------------
// Places, as a wall of little postcards grouped by region.
//   scene = which illustration to draw. One of:
//           city, coast, mountain, forest, waterfall,
//           lighthouse, lake, snow, bridge, geyser
//   pal   = colour set index, 0 to 7 (see PALETTES in Scenes.jsx)
//   note  = the line that shows on the opened postcard
// To add a place: drop a row into the right region.
// ---------------------------------------------------------------

export const regions = [
  {
    name: 'New England & the Northeast',
    places: [
      { name: 'New York City', scene: 'city', pal: 1, note: 'Loud, tall, and worth every minute.' },
      { name: 'Boston', scene: 'city', pal: 5, note: 'The one that turned into home.' },
      { name: 'Cape Cod', scene: 'coast', pal: 2, note: 'Grey shingles and better seafood.' },
      { name: 'Rockport', scene: 'lighthouse', pal: 3, note: 'A harbour that looks painted.' },
      { name: 'New Hampshire', scene: 'mountain', pal: 7, note: 'White Mountains, white knuckles.' },
      { name: 'Vermont', scene: 'forest', pal: 4, note: 'Green everywhere, syrup on everything.' },
      { name: 'Providence', scene: 'city', pal: 0, note: 'Small city, big appetite.' },
      { name: 'Newport', scene: 'coast', pal: 2, note: 'Cliff walk, borrowed mansions.' },
      { name: 'Connecticut', scene: 'forest', pal: 4, note: 'The quiet drive-through state.' },
      { name: 'New Haven', scene: 'city', pal: 6, note: 'Pizza worth the argument.' },
      { name: 'Upstate New York', scene: 'forest', pal: 5, note: 'Trees, lakes, no signal.' },
      { name: 'The Catskills', scene: 'mountain', pal: 1, note: 'Cabins and cold mornings.' },
      { name: 'Niagara Falls', scene: 'waterfall', pal: 2, note: 'Louder than anyone warns you.' },
      { name: 'Portland, Maine', scene: 'lighthouse', pal: 7, note: 'Lobster rolls and fog.' },
      { name: 'Bar Harbor', scene: 'coast', pal: 3, note: 'The edge of the country.' },
      { name: 'Acadia', scene: 'mountain', pal: 5, note: 'Sunrise from Cadillac Mountain.' },
      { name: 'Bangor', scene: 'forest', pal: 4, note: 'Maine, further in.' },
      { name: 'Kennebunkport', scene: 'lighthouse', pal: 0, note: 'A postcard pretending to be a town.' },
    ],
  },
  {
    name: 'Mid-Atlantic & the South',
    places: [
      { name: 'Charlottesville', scene: 'forest', pal: 4, note: 'Blue Ridge in the distance.' },
      { name: 'Atlanta', scene: 'city', pal: 6, note: 'Warm nights, warmer people.' },
      { name: 'Great Smoky Mountains', scene: 'mountain', pal: 7, note: 'Mist that earns the name.' },
      { name: 'Gatlinburg', scene: 'mountain', pal: 0, note: 'Kitsch at the foot of the hills.' },
    ],
  },
  {
    name: 'The Midwest',
    places: [
      { name: 'Chicago', scene: 'city', pal: 5, note: 'Wind, architecture, deep dish debate.' },
    ],
  },
  {
    name: 'Florida',
    places: [
      { name: 'Tampa', scene: 'coast', pal: 3, note: 'Gulf side, slower pace.' },
      { name: 'Fort Myers', scene: 'coast', pal: 0, note: 'Shell hunting at low tide.' },
      { name: 'Miami', scene: 'coast', pal: 3, note: 'Colour turned all the way up.' },
      { name: 'Orlando', scene: 'city', pal: 2, note: 'Yes, the parks. No regrets.' },
    ],
  },
  {
    name: 'Texas',
    places: [
      { name: 'Dallas', scene: 'city', pal: 6, note: 'Bigger, as promised.' },
      { name: 'Austin', scene: 'city', pal: 0, note: 'Live music and breakfast tacos.' },
    ],
  },
  {
    name: 'California & the West',
    places: [
      { name: 'San Francisco', scene: 'bridge', pal: 0, note: 'Fog rolling over the bridge.' },
      { name: 'South Bay', scene: 'city', pal: 2, note: 'Where the software lives.' },
      { name: 'Santa Cruz', scene: 'coast', pal: 3, note: 'Boardwalk and cold Pacific.' },
      { name: 'Lake Tahoe', scene: 'lake', pal: 5, note: 'Water so clear it looks fake.' },
      { name: 'Seattle', scene: 'city', pal: 7, note: 'Rain, coffee, mountains behind.' },
      { name: 'Leavenworth', scene: 'snow', pal: 7, note: 'A Bavarian village in Washington.' },
      { name: 'Portland, Oregon', scene: 'forest', pal: 4, note: 'Bookshops and bridges.' },
      { name: 'Seaside', scene: 'coast', pal: 2, note: 'Where the Oregon coast starts.' },
      { name: 'Cannon Beach', scene: 'coast', pal: 0, note: 'Haystack Rock at low tide.' },
      { name: 'Astoria', scene: 'bridge', pal: 5, note: 'River mouth, long bridge, sea lions.' },
    ],
  },
  {
    name: 'Wyoming',
    places: [
      { name: 'Yellowstone', scene: 'geyser', pal: 1, note: 'The ground breathes here.' },
      { name: 'Grand Teton', scene: 'mountain', pal: 5, note: 'Peaks straight out of the plain.' },
    ],
  },
]
