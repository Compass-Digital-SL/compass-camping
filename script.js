/* =========================================================
   WILDROAM — front-end concept logic (vanilla JS)
   No backend, no payments, no live availability.
   ========================================================= */
(() => {
'use strict';

/* ---------- CONFIG: fill in real details before launch ---------- */
const CONFIG = {
  brand: 'WILDROAM',
  whatsapp: '',      // international format, digits only, e.g. '94770000000'
  email: '',         // e.g. 'hello@example.com'
  phone: '',
  address: '',
  instagram: '',     // full URL; social links only render when set
  currency: 'LKR'
};

/* ---------- Data (illustrative sample data) ---------- */
const CATEGORIES = [
  { id: 'tents', name: 'Tents & Shelters' },
  { id: 'packs', name: 'Backpacks & Bags' },
  { id: 'sleep', name: 'Sleeping Bags & Mats' },
  { id: 'furniture', name: 'Camping Furniture' },
  { id: 'kitchen', name: 'Cooking & Camp Kitchen' },
  { id: 'lighting', name: 'Lighting & Lanterns' },
  { id: 'hiking', name: 'Hiking Essentials' },
  { id: 'hydration', name: 'Hydration' },
  { id: 'clothing', name: 'Outdoor Clothing' },
  { id: 'nav', name: 'Navigation & Accessories' }
];
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || id;

const PRODUCTS = [
  { id: 'ridge-2p', name: 'Ridge 2P Expedition Tent', cat: 'tents', price: 68500, img: ['p-tent-1', 'p-tent-2'],
    alt: ['A dome tent glowing from inside at dusk', 'A blue dome tent pitched in a forest clearing'],
    desc: 'A two-person dome shelter concept for exposed ridges and quiet forest pitches.',
    notes: ['Two-person dome layout', 'Twin doors with a porch on each side', 'Colour-coded pole sleeves for pitching in low light', 'Packs into a single carry sack'] },
  { id: 'nomad-45', name: 'Nomad 45L Trek Pack', cat: 'packs', price: 32900, img: ['p-pack-1', 'p-pack-2'],
    alt: ['A green trekking backpack leaning on a rock by a lake', 'A green trekking backpack on a stony shoreline'],
    desc: 'A top-loading trek pack concept sized for weekend loads and long days on the trail.',
    notes: ['45-litre concept volume', 'Lid pocket and front stash panel', 'Adjustable hip belt and shoulder straps', 'Side compression straps'] },
  { id: 'summit-bag', name: 'Summit Insulated Sleeping Bag', cat: 'sleep', price: 27400, img: ['p-bag-1', 'p-bag-2', 'p-bag-3'],
    alt: ['A blue sleeping bag on a grassy mountain ridge at sunset', 'A blue sleeping bag inside a tent looking out to the hills', 'Two sleeping bags laid out on rocks below snowy peaks'],
    desc: 'A mummy-cut sleeping bag concept for cool nights under canvas.',
    notes: ['Mummy-cut shape', 'Full-length side zip', 'Insulated hood with drawcord', 'Stuff sack included (concept)'] },
  { id: 'alpine-mat', name: 'Alpine Compact Sleeping Mat', cat: 'sleep', price: 9800, img: ['p-mat-1', 'p-mat-2'],
    alt: ['A rolled sleeping mat hanging from a tree branch in a forest', 'A rolled camping mat resting on a rock at sunrise'],
    desc: 'A roll-up sleeping mat concept that straps to the outside of a pack.',
    notes: ['Roll-up design', 'Carry strap included', 'Pairs with the Summit sleeping bag'] },
  { id: 'lowline-chair', name: 'Lowline Camp Chair', cat: 'furniture', price: 18900, img: ['p-chair-1', 'p-chair-2'],
    alt: ['A low folding camp chair on dry ground facing rocky mountains', 'A low folding camp chair in a dark pine forest'],
    desc: 'A low-slung folding chair concept for long evenings around camp.',
    notes: ['Low, reclined seat', 'Shock-corded folding frame', 'Packs into its own carry bag'] },
  { id: 'fieldcraft-stove', name: 'Fieldcraft Camp Stove', cat: 'kitchen', price: 12500, img: ['p-stove-1', 'p-stove-2'],
    alt: ['A small canister stove heating a pot on a rock at dusk', 'A canister stove boiling water in a mug at sunrise'],
    desc: 'A compact canister-top burner concept for a hot brew at the end of the day.',
    notes: ['Canister-top burner design', 'Folding pot supports', 'Fuel canister sold separately', 'Always follow the stove maker’s instructions'] },
  { id: 'basecamp-cook', name: 'Basecamp Cook Set', cat: 'kitchen', price: 15800, img: ['p-cook-1', 'p-cook-2'],
    alt: ['Two kettles and a pot over a campfire', 'A skillet cooking over an open campfire'],
    desc: 'A nesting pot-and-kettle set concept for shared camp meals.',
    notes: ['Nesting pots and kettle', 'Fold-flat handles', 'Mesh carry bag'] },
  { id: 'ember-lantern', name: 'Ember Portable Lantern', cat: 'lighting', price: 7600, img: ['p-lantern-1', 'p-lantern-2'],
    alt: ['A glowing lantern on the ground at dusk', 'A lantern hanging from a branch at night'],
    desc: 'A warm-glow lantern concept for the camp table or a low branch.',
    notes: ['Warm-glow light', 'Hanging bail handle', 'Guarded glass housing'] },
  { id: 'wayfinder-headlamp', name: 'Wayfinder Headlamp', cat: 'lighting', price: 6400, img: ['p-headlamp-1', 'p-headlamp-2'],
    alt: ['A person wearing a headlamp in a dark tent', 'A hiker with a headlamp on a mountain path at night'],
    desc: 'A hands-free headlamp concept for pre-dawn starts and late arrivals.',
    notes: ['Adjustable head strap', 'Tilting lamp housing', 'Spot and wide beam modes (concept)'] },
  { id: 'trailmark-poles', name: 'Trailmark Hiking Poles', cat: 'hiking', price: 14200, img: ['p-poles-1', 'p-poles-2'],
    alt: ['A pair of trekking poles planted in grass on a hillside', 'Trekking poles resting on a rock above a lake'],
    desc: 'An adjustable pair of trekking poles concept for steep ground and long descents.',
    notes: ['Sold as a pair', 'Adjustable length', 'Padded grips with wrist straps'] },
  { id: 'roam-drybag', name: 'Roam Dry Storage Bag', cat: 'packs', price: 5200, img: ['p-drybag-1', 'p-drybag-2'],
    alt: ['A yellow roll-top storage bag strapped to a bike on a pebble beach', 'Two backpacks and kit bags on grey rocks'],
    desc: 'A roll-top storage bag concept for keeping spare layers and kit organised.',
    notes: ['Roll-top closure', 'Strap attachment points', 'Fits inside or outside a pack'] },
  { id: 'ridgewater-bottle', name: 'Ridgewater Insulated Bottle', cat: 'hydration', price: 5900, img: ['p-bottle-1'],
    alt: ['A black insulated bottle on a rock beside a lake'],
    desc: 'A double-walled bottle concept for the trail and the camp table.',
    notes: ['Double-wall concept', 'Loop cap for clipping to a pack', 'Wide mouth for easy filling'] },
  { id: 'bearing-compass', name: 'Bearing Field Compass', cat: 'nav', price: 4800, img: ['p-compass-1', 'p-compass-2'],
    alt: ['A close-up of a round compass dial', 'A baseplate compass resting on a topographic map'],
    desc: 'A classic field compass concept for map-and-compass navigation.',
    notes: ['Baseplate-style design', 'Lanyard included', 'Learn and practise navigation before relying on any compass'] },
  { id: 'stormline-shell', name: 'Stormline Shell Jacket', cat: 'clothing', price: 29500, img: ['p-jacket-1', 'p-jacket-2'],
    alt: ['A hiker in an orange and blue hooded jacket on a misty forest trail', 'A hooded orange and blue jacket seen from behind against green hills'],
    desc: 'A hooded shell jacket concept for changeable mountain weather.',
    notes: ['Adjustable hood', 'Two-tone colourway', 'Hand pockets'] }
];
const productById = id => PRODUCTS.find(p => p.id === id);

const ADVENTURES = [
  { id: 'weekend', name: 'Weekend Camping', blurb: 'Two nights, easy access, good food around the fire.', gear: ['tents', 'sleep', 'kitchen', 'lighting', 'furniture'] },
  { id: 'mountain', name: 'Mountain Trekking', blurb: 'Higher ground, longer days, cooler nights.', gear: ['packs', 'sleep', 'clothing', 'hiking', 'nav'] },
  { id: 'forest', name: 'Forest Exploration', blurb: 'Shaded trails, birdsong and quiet clearings.', gear: ['packs', 'lighting', 'hiking', 'nav', 'hydration'] },
  { id: 'lakeside', name: 'Lakeside Escape', blurb: 'Still water, slow mornings, a chair by the shore.', gear: ['tents', 'furniture', 'kitchen', 'lighting', 'sleep'] },
  { id: 'guided', name: 'Guided Hiking', blurb: 'Let someone who knows the way set the route.', gear: ['packs', 'hiking', 'hydration', 'clothing'] },
  { id: 'family', name: 'Family Outdoor Trip', blurb: 'Gentle terrain, room to play, early nights.', gear: ['tents', 'furniture', 'kitchen', 'lighting', 'sleep'] }
];
const advById = id => ADVENTURES.find(a => a.id === id);

const DIFF = ['Easy', 'Moderate', 'Challenging'];
const DESTINATIONS = [
  { id: 'kestrel-ridge', name: 'Kestrel Ridge Camp', region: 'Upper Ridges', env: 'Mountain', diff: 'Challenging', adv: ['mountain', 'guided'],
    pos: [205, 150], img: 'd-ridge', alt: ['A small tent on a high grassy ridge above a lake and mountains', 'Snow-dusted peaks under heavy cloud', 'A dome tent on a mountaintop with the sun low behind it'],
    desc: 'A high, open shoulder of grass and rock where the tent door opens straight onto the sunrise. Wind and cold nights are part of the story up here.',
    acts: ['Ridge trekking', 'Sunrise viewing', 'Photography'],
    bring: [['Warm layers and a hooded shell', 'clothing'], ['A sleeping bag for cold nights', 'sleep'], ['Trekking poles for the descent', 'hiking'], ['A headlamp for pre-dawn starts', 'lighting']],
    prep: ['Exposed ground — check the forecast and be ready to turn back.', 'Expect a steep approach on foot; pack light.', 'Ask the campsite team about access and any permit conditions.'] },
  { id: 'glasswater-tarn', name: 'Glasswater Tarn', region: 'Upper Ridges', env: 'Lakeside', diff: 'Moderate', adv: ['mountain', 'lakeside'],
    pos: [296, 232], img: 'd-tarn', alt: ['A grey tent beside a mountain lake with peaks behind', 'Red and grey tents on a grassy slope above a valley lake', 'Two tents on a mountain shoulder with a lake below at dusk'],
    desc: 'A small mountain lake in a bowl of grass and scree — glassy at dawn, loud with wind by afternoon.',
    acts: ['Lakeshore walks', 'Stargazing', 'Photography'],
    bring: [['Insulated layers for still, cold mornings', 'clothing'], ['A stove for a hot brew', 'kitchen'], ['A camp chair for the shoreline', 'furniture']],
    prep: ['Mornings near water can be much colder than the valley.', 'Keep camp well back from the shoreline.', 'Pack out all waste — there are no bins on a concept tarn.'] },
  { id: 'hollow-pine', name: 'Hollow Pine Clearing', region: 'Old Pine Woods', env: 'Forest', diff: 'Easy', adv: ['forest', 'weekend', 'family'],
    pos: [118, 196], img: 'd-pine', alt: ['A small tent among tall forest trees in soft light', 'An orange tent glowing in a sunlit forest', 'A tent pitched in green woodland'],
    desc: 'A sheltered clearing under tall pines, soft underfoot and quiet after dark. A good first night out.',
    acts: ['Forest walks', 'Birdwatching', 'Camp cooking'],
    bring: [['A lantern for the camp table', 'lighting'], ['A cook set for shared meals', 'kitchen'], ['A sleeping mat for root-y ground', 'sleep']],
    prep: ['Only light fires where it is explicitly permitted.', 'Store food securely and keep a clean camp.', 'Shade means cooler evenings — bring a warm layer.'] },
  { id: 'stillmere-shore', name: 'Stillmere Shore', region: 'Still Waters', env: 'Lakeside', diff: 'Easy', adv: ['lakeside', 'weekend', 'family'],
    pos: [300, 300], img: 'd-mere', alt: ['A dark lake below a misty forested hill', 'A green tent under green trees beside the water', 'A grey tent on a rocky rise above a lake at sunrise'],
    desc: 'A long, low shoreline with misty mornings and calm evenings. Slow down, pull up a chair and watch the water.',
    acts: ['Paddling', 'Shoreline walks', 'Quiet mornings'],
    bring: [['A camp chair', 'furniture'], ['A roll-top bag for spare layers', 'packs'], ['A lantern for the evening', 'lighting']],
    prep: ['Never swim or paddle alone; check local rules first.', 'Mist can roll in fast — keep layers handy.', 'Respect wildlife at the water’s edge.'] },
  { id: 'ferncourse-bend', name: 'Ferncourse Bend', region: 'River Valleys', env: 'Riverside', diff: 'Easy', adv: ['weekend', 'family', 'forest'],
    pos: [226, 360], img: 'd-fern', alt: ['Tents on a green riverside meadow', 'Green trees overhanging a calm river', 'An aerial view of a river winding through forest'],
    desc: 'A grassy bend in a slow river, framed by trees. Easy walking, picnic afternoons and the sound of water all night.',
    acts: ['River walks', 'Picnics', 'Nature observation'],
    bring: [['A water bottle', 'hydration'], ['A tent with a good porch', 'tents'], ['A headlamp', 'lighting']],
    prep: ['River levels can change after rain upstream — pitch well above the water.', 'Keep soaps and food scraps out of the river.', 'Supervise children near water at all times.'] },
  { id: 'mistfold-hills', name: 'Mistfold Hills', region: 'Mist Hills', env: 'Hill country', diff: 'Moderate', adv: ['guided', 'weekend', 'mountain'],
    pos: [160, 372], img: 'd-mist', alt: ['Rolling green tea-covered hills in mist', 'Misty mountains covered in green forest', 'Misty hills with trees in the foreground'],
    desc: 'Rolling, terraced hill country wrapped in cloud. Steady walking between viewpoints, with the mist lifting and falling all day.',
    acts: ['Hill walks', 'Viewpoints', 'Photography'],
    bring: [['A shell jacket for drizzle', 'clothing'], ['Trekking poles for slippery paths', 'hiking'], ['A daypack', 'packs']],
    prep: ['Paths can be slick in the mist; take your time.', 'Visibility can drop quickly — stay on marked routes.', 'Respect private land and working estates.'] },
  { id: 'saltwind-point', name: 'Saltwind Point', region: 'Salt Coast', env: 'Coastal', diff: 'Easy', adv: ['weekend', 'family'],
    pos: [292, 470], img: 'd-salt', alt: ['Two orange tents on a beach under a bright sky', 'A red dome tent on a sandy shore', 'A small blue tent on a wide empty beach'],
    desc: 'A wide, open beach where the wind keeps the evenings fresh and the sunsets long. Sand between everything.',
    acts: ['Beach camping', 'Sunset watching', 'Shoreline walks'],
    bring: [['Plenty of water', 'hydration'], ['A tent that copes with wind', 'tents'], ['A camp chair', 'furniture']],
    prep: ['Check tide times and pitch well above the high-water line.', 'Sun and wind exposure — pack shade and water.', 'Leave dunes and nesting areas undisturbed.'] },
  { id: 'deepcanopy-falls', name: 'Deepcanopy Falls', region: 'Deep Interior', env: 'Remote wilderness', diff: 'Challenging', adv: ['forest', 'guided'],
    pos: [94, 300], img: 'd-canopy', alt: ['Two waterfalls cascading through dense jungle', 'Lush ferns and trees around a waterfall', 'A small waterfall in a dark green forest'],
    desc: 'Dense, humid forest and falling water, far from the nearest road. The kind of place best reached with someone who knows it.',
    acts: ['Jungle trekking', 'Waterfall viewing', 'Wildlife observation'],
    bring: [['A compass and a paper map', 'nav'], ['A headlamp', 'lighting'], ['A roll-top bag for dry clothes', 'packs'], ['Water and a way to carry plenty of it', 'hydration']],
    prep: ['Remote terrain — a guide is strongly recommended.', 'Tell someone your route and expected return.', 'Do not rely on phone signal for navigation.'] }
];
const destById = id => DESTINATIONS.find(d => d.id === id);

const GUIDE_CATS = ['Hiking & trekking', 'Mountain routes', 'Forest exploration', 'Camping trips', 'Nature & wildlife observation', 'Beginner outdoor experiences', 'Group expeditions'];
const TRIP_TYPES = ['Day hike', 'Overnight camp', 'Multi-day trek'];
const FORMATS = ['Private', 'Group'];
const LEVELS = ['Beginner-friendly', 'Intermediate', 'Experienced'];
const GUIDES = [
  { id: 'arun', name: 'Arun Devaraj', img: 'g-1', alt: 'A man in a red and black jacket in front of snowy mountains', role: 'Ridges & high ground',
    cats: ['Mountain routes', 'Hiking & trekking', 'Group expeditions'], regions: ['Upper Ridges', 'Mist Hills'], trips: ['Day hike', 'Multi-day trek'], formats: ['Private', 'Group'], levels: ['Intermediate', 'Experienced'], langs: ['English', 'Tamil'],
    intro: 'Arun is a concept profile for a guide who loves an early start and a long ridge. His trips are built around steady pacing, big views and knowing when to turn around.',
    dests: ['kestrel-ridge', 'glasswater-tarn', 'mistfold-hills'] },
  { id: 'maren', name: 'Maren Holt', img: 'g-2', alt: 'A woman in a hooded jacket looking out over a forest', role: 'Forest & quiet places',
    cats: ['Forest exploration', 'Nature & wildlife observation', 'Beginner outdoor experiences'], regions: ['Old Pine Woods', 'River Valleys'], trips: ['Day hike', 'Overnight camp'], formats: ['Private', 'Group'], levels: ['Beginner-friendly', 'Intermediate'], langs: ['English'],
    intro: 'Maren is a concept profile for a slow-walking forest guide: bird calls, tracks in the mud and the names of things. Ideal for first nights out and curious walkers.',
    dests: ['hollow-pine', 'ferncourse-bend'] },
  { id: 'dimas', name: 'Dimas Pratama', img: 'g-3', alt: 'A smiling man with a large backpack in a green forest', role: 'Camping trips & group logistics',
    cats: ['Camping trips', 'Group expeditions', 'Hiking & trekking'], regions: ['Old Pine Woods', 'Still Waters', 'Deep Interior'], trips: ['Overnight camp', 'Multi-day trek'], formats: ['Group'], levels: ['Beginner-friendly', 'Intermediate', 'Experienced'], langs: ['English', 'Sinhala'],
    intro: 'Dimas is a concept profile for the person who makes group camps run smoothly — pitching, cooking, timing and a good fire story.',
    dests: ['hollow-pine', 'stillmere-shore', 'deepcanopy-falls'] },
  { id: 'isla', name: 'Isla Brennan', img: 'g-4', alt: 'A woman in a beanie and puffer jacket by a lake', role: 'Lakes & gentle trails',
    cats: ['Beginner outdoor experiences', 'Camping trips', 'Nature & wildlife observation'], regions: ['Still Waters', 'Salt Coast'], trips: ['Day hike', 'Overnight camp'], formats: ['Private', 'Group'], levels: ['Beginner-friendly'], langs: ['English'],
    intro: 'Isla is a concept profile for a calm, encouraging guide for families and first-timers — short distances, good snacks and plenty of time to look around.',
    dests: ['stillmere-shore', 'saltwind-point', 'ferncourse-bend'] },
  { id: 'tomas', name: 'Tomas Ardi', img: 'g-5', alt: 'A man sitting on a rock above green hills', role: 'Hill country & viewpoints',
    cats: ['Hiking & trekking', 'Mountain routes', 'Nature & wildlife observation'], regions: ['Mist Hills', 'Upper Ridges'], trips: ['Day hike', 'Multi-day trek'], formats: ['Private'], levels: ['Intermediate', 'Experienced'], langs: ['English', 'Sinhala'],
    intro: 'Tomas is a concept profile for a hill-country walker who plans routes around the light — mist in the morning, viewpoints in the afternoon.',
    dests: ['mistfold-hills', 'kestrel-ridge'] },
  { id: 'meilin', name: 'Mei Lin Soh', img: 'g-6', alt: 'A woman in a hat standing among tall trees', role: 'Deep forest & wildlife',
    cats: ['Forest exploration', 'Nature & wildlife observation', 'Group expeditions'], regions: ['Deep Interior', 'Old Pine Woods'], trips: ['Overnight camp', 'Multi-day trek'], formats: ['Private', 'Group'], levels: ['Intermediate', 'Experienced'], langs: ['English', 'Tamil'],
    intro: 'Mei Lin is a concept profile for a patient, detail-minded forest guide — the one who spots the bird before anyone hears it.',
    dests: ['deepcanopy-falls', 'hollow-pine'] }
];
const guideById = id => GUIDES.find(g => g.id === id);
const LANGS = [...new Set(GUIDES.flatMap(g => g.langs))];

const ARTICLES = [
  { id: 'first-trip', img: 'j-pack', cat: 'Packing', title: 'What to Pack for Your First Camping Trip', ex: 'Shelter, sleep, light, water, food — the five things to get right before anything else.',
    body: [['p', 'Your first night out doesn’t need a mountain of kit. It needs the right few things, packed so you can find them in the dark.'], ['h', 'Start with the big five'], ['ul', ['Shelter: a tent you have pitched at least once at home.', 'Sleep: a sleeping bag suited to the likely night-time temperature, plus a mat.', 'Light: a headlamp, and a lantern for camp.', 'Water: enough to drink and cook, or a reliable way to get more.', 'Food: simple meals and a way to heat them.']], ['h', 'Then the small things'], ['p', 'Spare socks, a warm layer, a rain shell, a small first-aid kit, a rubbish bag to pack out everything, and a charged phone kept for emergencies. Lay it all out on the floor first, then pack the things you’ll need last at the bottom.'], ['p', 'Keep it simple. You’ll learn more from one easy night out than from a week of reading lists.']] },
  { id: 'choose-tent', img: 'j-tent', cat: 'Gear', title: 'Choosing a Tent for Your Adventure', ex: 'Capacity, weight, weather and how easily it pitches — what actually matters.',
    body: [['p', 'A tent is a small house you carry. The best one is the one that suits where you’re going and how you travel.'], ['h', 'Four questions'], ['ul', ['How many people, and how much kit will live inside?', 'Will you carry it far, or is the car close by?', 'What weather are you likely to meet — wind, rain, heat?', 'Can you pitch it quickly, alone, in fading light?']], ['p', 'A little more space than the label suggests usually makes for a better night. Practise pitching at home before the trip, and always check the maker’s guidance for the specific tent.']] },
  { id: 'outdoor-cooking', img: 'j-cook', cat: 'Camp Kitchen', title: 'A Beginner’s Guide to Outdoor Cooking', ex: 'One pot, a few ingredients and a safe set-up go a long way.',
    body: [['p', 'Good camp food is simple food. A one-pot meal and a hot drink at the end of the day feel better outdoors than almost anything at home.'], ['h', 'Keep it safe'], ['ul', ['Cook on stable, level ground, well away from tents and dry grass.', 'Never cook inside a tent or closed porch.', 'Only light fires where they are explicitly allowed.', 'Follow the instructions for your stove and fuel.']], ['h', 'Keep it easy'], ['p', 'Prep at home: chop, measure and bag ingredients. Pack out every scrap of food and packaging, and wash up away from streams and lakes.']] },
  { id: 'mountain-weekend', img: 'j-weekend', cat: 'Trip Planning', title: 'Planning a Weekend in the Mountains', ex: 'Pick a realistic route, check the weather and build in a turn-back time.',
    body: [['p', 'Mountain weekends reward a bit of planning. Distances feel longer and weather changes faster up high.'], ['h', 'A simple plan'], ['ul', ['Choose a route well within the group’s ability.', 'Check the forecast close to departure, and again before you set off.', 'Set a turn-back time and stick to it.', 'Tell someone your route and when you expect to be back.']], ['p', 'If you’re new to mountain terrain, going with an experienced guide is a good way to learn.']] },
  { id: 'changing-weather', img: 'j-weather', cat: 'Weather', title: 'How to Prepare for Changing Weather', ex: 'Layers, a shell and a plan B — because the forecast is only a forecast.',
    body: [['p', 'Outdoor weather rarely follows the script. Being ready for change is mostly about layers and decisions.'], ['h', 'Layer up'], ['ul', ['A base layer that dries quickly.', 'A warm mid layer.', 'A hooded shell for wind and rain.', 'A hat and gloves, even when it seems unlikely.']], ['h', 'Decide early'], ['p', 'If conditions worsen, it’s fine to shorten the route or head home. Mist, storms and high water are good reasons to wait. Check local forecasts and any official warnings before and during your trip.']] },
  { id: 'leave-no-trace', img: 'j-lnt', cat: 'Ethos', title: 'Leave No Trace: Respect the Outdoors', ex: 'Simple habits that keep wild places wild for the next person.',
    body: [['p', 'The places we love stay special because people look after them. Most of it comes down to a few habits.'], ['ul', ['Plan ahead and know the local rules.', 'Travel and camp on durable ground.', 'Pack out all rubbish, including food scraps.', 'Leave what you find — plants, rocks, history.', 'Keep fires small and only where allowed, or skip them.', 'Watch wildlife from a distance and never feed animals.', 'Keep noise down and give others space.']], ['p', 'Leave every campsite a little better than you found it.']] },
  { id: 'choose-backpack', img: 'j-backpack', cat: 'Gear', title: 'Choosing the Right Hiking Backpack', ex: 'Volume, fit and how the load sits on your hips.',
    body: [['p', 'A pack that fits well makes a heavy load feel lighter. One that doesn’t will tell you about it for every kilometre.'], ['h', 'What to look at'], ['ul', ['Volume: day trips need far less than multi-day treks.', 'Fit: torso length and hip belt matter more than features.', 'Access: lid, front or side pockets for things you need often.', 'Comfort: try it loaded, not empty.']], ['p', 'Pack heavy items close to your back and centred, and adjust the straps through the day.']] }
];

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => CONFIG.currency + ' ' + Math.round(n).toLocaleString('en-US');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const srcset = (key, kind) => kind === 'sq'
  ? `assets/img/${key}-600.webp 600w, assets/img/${key}-1200.webp 1200w`
  : `assets/img/${key}-800.webp 800w, assets/img/${key}-1600.webp 1600w`;
const imgTag = (key, alt, sizes, kind = 'land', extra = '') =>
  `<img src="assets/img/${key}-${kind === 'sq' ? 600 : 800}.webp" srcset="${srcset(key, kind)}" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
};
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const fmtDate = d => d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '';
const nights = (a, b) => Math.round((b - a) / DAY);

document.documentElement.classList.add('js');

let toastT;
function toast(msg, action) {
  const t = $('#toast');
  t.innerHTML = esc(msg) + (action ? ` <button type="button">${esc(action.label)}</button>` : '');
  if (action) $('button', t).onclick = () => { action.fn(); t.classList.remove('is-on'); };
  t.classList.add('is-on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('is-on'), 3800);
}

/* ---------- Dialog helper ---------- */
const openers = new WeakMap();
function openDlg(d) {
  if (!d.open) {
    openers.set(d, document.activeElement);
    d.showModal();
    document.body.style.overflow = 'hidden';
  }
}
function closeDlg(d) { if (d.open) d.close(); }
$$('dialog').forEach(d => {
  d.addEventListener('close', () => {
    if (!$$('dialog').some(x => x.open)) document.body.style.overflow = '';
    const o = openers.get(d);
    if (o && document.contains(o) && typeof o.focus === 'function') o.focus({ preventScroll: true });
  });
  d.addEventListener('click', e => {
    if (e.target === d) closeDlg(d); // backdrop
    if (e.target.closest('[data-close]')) closeDlg(d);
  });
});
function closeAll() { $$('dialog').forEach(closeDlg); }
function goTo(hash) {
  closeAll();
  const el = $(hash);
  if (!el) return;
  setTimeout(() => {
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', hash);
  }, 60);
}

/* ---------- Header / nav ---------- */
const hdr = $('#hdr');
const menuBtn = $('.menubtn');
const mnav = $('#mnav');
let lastY = scrollY;
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('is-solid', y > 40);
  hdr.classList.toggle('is-hidden', y > 500 && y > lastY + 4 && mnav.hidden);
  if (y < lastY - 4) hdr.classList.remove('is-hidden');
  lastY = y;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mnav.hidden = !open;
  if (open) hdr.classList.remove('is-hidden');
  mnav.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  hdr.classList.toggle('is-solid', open || scrollY > 40);
  if (open) $('a', mnav).focus();
}
menuBtn.addEventListener('click', () => setMenu(mnav.hidden));
mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !mnav.hidden) { setMenu(false); menuBtn.focus(); } });
matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches && !mnav.hidden) setMenu(false); });

// active section indicator
const ink = $('.nav__ink');
const navLinks = $$('.nav__list a');
function moveInk(a) {
  if (!a || !a.offsetParent) { ink.style.opacity = 0; return; }
  const nav = $('.nav').getBoundingClientRect(), r = a.getBoundingClientRect();
  ink.style.width = (r.width - 24) + 'px';
  ink.style.transform = `translateX(${r.left - nav.left + 12}px)`;
  ink.style.opacity = 1;
}
const sectionMap = { discover: 'discover', shop: 'shop', campsites: 'campsites', book: 'campsites', guides: 'guides', 'guide-request': 'guides', plan: null, journal: 'journal', about: 'about', faq: 'about' };
const secIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const key = sectionMap[en.target.id];
    navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.nav === key));
    moveInk(navLinks.find(a => a.dataset.nav === key));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
Object.keys(sectionMap).forEach(id => { const el = document.getElementById(id); if (el) secIO.observe(el); });
const topIO = new IntersectionObserver(([en]) => { if (en.isIntersecting) { navLinks.forEach(a => a.classList.remove('is-active')); ink.style.opacity = 0; } }, { rootMargin: '-45% 0px -50% 0px' });
topIO.observe($('#top'));
addEventListener('resize', () => moveInk($('.nav__list a.is-active')));

// reveal
const revIO = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revIO.unobserve(en.target); } });
}, { rootMargin: '0px 0px -8% 0px', threshold: .05 });
function observeReveals(root = document) { $$('.reveal:not(.is-in)', root).forEach(el => revIO.observe(el)); }
observeReveals();
const routeIO = new IntersectionObserver(([en]) => { if (en.isIntersecting) { en.target.classList.add('is-in'); routeIO.disconnect(); } }, { threshold: .25 });
routeIO.observe($('#discover'));

/* ---------- Steppers ---------- */
function initStepper(st) {
  const input = $('input', st);
  const min = +st.dataset.min || 1, max = +st.dataset.max || 99;
  const sync = () => {
    let v = parseInt(input.value, 10);
    if (isNaN(v)) v = min;
    v = Math.max(min, Math.min(max, v));
    input.value = v;
    $('[data-step="-1"]', st).disabled = v <= min;
    $('[data-step="1"]', st).disabled = v >= max;
  };
  st.addEventListener('click', e => {
    const b = e.target.closest('[data-step]');
    if (!b) return;
    input.value = (parseInt(input.value, 10) || min) + +b.dataset.step;
    sync();
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  input.addEventListener('change', () => { sync(); input.dispatchEvent(new Event('input', { bubbles: true })); });
  sync();
  st._sync = sync;
}
$$('[data-stepper]').forEach(initStepper);

/* ---------- Calendar (date range) ---------- */
class RangeCal {
  constructor(el, opts = {}) {
    this.el = el;
    this.startLabel = opts.startLabel || el.dataset.startLabel || 'Start';
    this.endLabel = opts.endLabel || el.dataset.endLabel || 'End';
    this.optionalEnd = opts.optionalEnd ?? el.dataset.optionalEnd === '1';
    this.onChange = opts.onChange || (() => {});
    this.dark = !!opts.dark;
    this.start = opts.start || null; this.end = opts.end || null;
    const t = today0();
    const base = this.start || t;
    this.view = new Date(base.getFullYear(), base.getMonth(), 1);
    this.hover = null;
    this.uid = 'c' + Math.random().toString(36).slice(2, 8);
    el.classList.add('cal');
    if (this.dark) el.classList.add('cal--dark');
    el.addEventListener('click', e => this.click(e));
    el.addEventListener('mouseover', e => {
      const b = e.target.closest('.cal__d');
      if (b && this.start && !this.end && !b.disabled) { this.hover = new Date(+b.dataset.t); this.paint(); }
    });
    el.addEventListener('mouseleave', () => { if (this.hover) { this.hover = null; this.paint(); } });
    this.render();
  }
  months() { return matchMedia('(max-width: 860px)').matches ? 1 : 2; }
  set(start, end) { this.start = start; this.end = end; if (start) this.view = new Date(start.getFullYear(), start.getMonth(), 1); this.render(); }
  clear() { this.start = this.end = null; this.hover = null; this.render(); this.onChange(this); }
  click(e) {
    const nav = e.target.closest('.cal__nav');
    if (nav) {
      this.view = new Date(this.view.getFullYear(), this.view.getMonth() + (+nav.dataset.dir), 1);
      this.render();
      const again = $(`.cal__nav[data-dir="${nav.dataset.dir}"]`, this.el);
      if (again && !again.disabled) again.focus(); else $('.cal__nav:not(:disabled)', this.el)?.focus();
      return;
    }
    if (e.target.closest('[data-cal-clear]')) { this.clear(); return; }
    const b = e.target.closest('.cal__d');
    if (!b || b.disabled) return;
    const d = new Date(+b.dataset.t);
    if (!this.start || this.end) { this.start = d; this.end = null; }
    else if (d <= this.start) { this.start = d; }
    else { this.end = d; }
    this.hover = null;
    this.render();
    const nb = $(`.cal__d[data-t="${+d}"]`, this.el); if (nb) nb.focus();
    this.onChange(this);
  }
  hint() {
    if (!this.start) return `Select your ${this.startLabel.toLowerCase()} date.`;
    if (!this.end) return this.optionalEnd ? `Select an ${this.endLabel.toLowerCase()} date (optional — leave it open if unsure).` : `Now select your ${this.endLabel.toLowerCase()} date — it must be after the ${this.startLabel.toLowerCase()}.`;
    const n = nights(this.start, this.end);
    return this.optionalEnd ? `${n + 1} days selected.` : `${n} night${n === 1 ? '' : 's'} selected.`;
  }
  render() {
    const t = today0();
    const minView = new Date(t.getFullYear(), t.getMonth(), 1);
    const n = this.months();
    const wd = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    let monthsHtml = '';
    for (let i = 0; i < n; i++) {
      const m = new Date(this.view.getFullYear(), this.view.getMonth() + i, 1);
      const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      const lead = (m.getDay() + 6) % 7;
      let cells = wd.map(w => `<span class="cal__wd" aria-hidden="true">${w}</span>`).join('');
      for (let k = 0; k < lead; k++) cells += '<span aria-hidden="true"></span>';
      for (let day = 1; day <= days; day++) {
        const d = new Date(m.getFullYear(), m.getMonth(), day);
        const past = d < t;
        cells += `<button type="button" class="cal__d${+d === +t ? ' is-today' : ''}" data-t="${+d}" ${past ? 'disabled' : ''} aria-label="${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${past ? ' (past date, unavailable to select)' : ''}">${day}</button>`;
      }
      const title = m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
      monthsHtml += `<div class="cal__m"><h4 id="${this.uid}-m${i}">${title}</h4><div class="cal__grid" role="group" aria-labelledby="${this.uid}-m${i}">${cells}</div></div>`;
    }
    const prevDisabled = this.view <= minView;
    const sel = (lab, d, next) => `<div class="cal__pill${next ? ' is-next' : ''}"><span>${lab}</span><b class="${d ? '' : 'is-empty'}">${d ? fmtDate(d) : (lab === this.endLabel && this.optionalEnd ? 'Optional' : 'Not selected')}</b></div>`;
    this.el.innerHTML = `
      <div class="cal__top">
        <div class="cal__sel">${sel(this.startLabel, this.start, !this.start)}${sel(this.endLabel, this.end, this.start && !this.end)}</div>
      </div>
      <div class="cal__months">
        <button type="button" class="cal__nav cal__nav--prev" data-dir="-1" aria-label="Previous month" ${prevDisabled ? 'disabled' : ''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
        <button type="button" class="cal__nav cal__nav--next" data-dir="1" aria-label="Next month"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
        ${monthsHtml}
      </div>
      <div class="cal__foot"><span class="cal__hint" aria-live="polite">${this.hint()}</span>${this.start ? '<button type="button" class="textlink" data-cal-clear>Clear dates</button>' : ''}</div>`;
    this.paint();
  }
  paint() {
    const s = this.start ? +this.start : null, e = this.end ? +this.end : null, h = this.hover ? +this.hover : null;
    $$('.cal__d', this.el).forEach(b => {
      const v = +b.dataset.t;
      b.classList.toggle('is-start', v === s);
      b.classList.toggle('is-end', v === e);
      b.classList.toggle('in-range', !!(s && e && v > s && v < e));
      b.classList.toggle('is-preview', !!(s && !e && h && v > s && v <= h));
      b.setAttribute('aria-pressed', String(v === s || v === e));
    });
  }
}
let calMode = matchMedia('(max-width: 860px)').matches;
const cals = [];
addEventListener('resize', () => {
  const m = matchMedia('(max-width: 860px)').matches;
  if (m !== calMode) { calMode = m; cals.forEach(c => { if (c.el.isConnected) c.render(); }); }
});

/* ---------- Handoff (WhatsApp / email / copy) ---------- */
const ICON = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.4 2 2 3.8 4.5 4.6l1-1.2 2 .9c-.2 1.2-1.2 1.9-2.4 1.7-3.2-.6-5.7-3.1-6.2-6.2-.2-1.2.5-2.2 1.7-2.4l.9 2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>'
};
function waUrl(text) { return CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`; }
function mailUrl(subject, text) { return `mailto:${encodeURIComponent(CONFIG.email || '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`; }
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove(); return ok;
  }
}
function renderHandoff(box, { title, line, subject, text, dark = true }) {
  box.hidden = false;
  box.innerHTML = `
    <p class="handoff__ok"><b>${esc(title)}</b>${esc(line)}</p>
    <div class="handoff__btns">
      <a class="btn ${dark ? 'btn--line-light' : 'btn--line'}" href="${waUrl(text)}" target="_blank" rel="noopener" data-h="wa">${ICON.wa} Send via WhatsApp</a>
      <a class="btn ${dark ? 'btn--line-light' : 'btn--line'}" href="${mailUrl(subject, text)}" data-h="mail">${ICON.mail} Send by email</a>
      <button class="btn ${dark ? 'btn--line-light' : 'btn--line'}" type="button" data-h="copy">${ICON.copy} Copy summary</button>
    </div>
    <p class="handoff__cfg">${CONFIG.whatsapp || CONFIG.email
      ? 'Your message opens in WhatsApp or your email app for you to review and send. Nothing is sent automatically.'
      : 'Demo note: no shop WhatsApp number or email address is configured yet, so WhatsApp asks you to choose a chat and email opens without a recipient. Nothing is sent automatically.'}</p>`;
  $('[data-h="copy"]', box).addEventListener('click', async e => {
    const btn = e.currentTarget;
    const ok = await copyText(text);
    toast(ok ? 'Summary copied to your clipboard.' : 'Couldn’t copy automatically — please select and copy the summary.');
    if (ok) btn.lastChild.textContent = ' Copied';
  });
  box.dataset.text = text;
}

/* ---------- Validation ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* A prepared summary goes stale as soon as the form changes or fails validation. */
const HANDOFF_OF = { coForm: 'coHandoff', campForm: 'campHandoff', guideForm: 'guideHandoff', pForm: 'pHandoff' };
function staleHandoff(form) {
  const box = form && document.getElementById(HANDOFF_OF[form.id]);
  if (box) { box.hidden = true; box.innerHTML = ''; }
}
function validate(form, extra = {}) {
  let first = null; const errs = {};
  const val = n => (form.elements[n]?.value || '').trim();
  $$('[required]', form).forEach(f => {
    if (!f.name) return;
    if (!f.value.trim()) errs[f.name] = f.tagName === 'SELECT' ? 'Please choose an option.' : 'This field is required.';
  });
  if (form.elements.email && val('email') && !EMAIL_RE.test(val('email'))) errs.email = 'Please enter a valid email address.';
  if (form.elements.phone && val('phone') && val('phone').replace(/\D/g, '').length < 7) errs.phone = 'Please enter a phone or WhatsApp number (at least 7 digits).';
  Object.assign(errs, extra);
  $$('[data-err]', form).forEach(s => { s.textContent = errs[s.dataset.err] || ''; });
  $$('input, select, textarea', form).forEach(f => {
    if (!f.name) return;
    const bad = !!errs[f.name];
    f.setAttribute('aria-invalid', String(bad));
    const err = $(`[data-err="${f.name}"]`, form);
    if (err) { err.id = err.id || 'err-' + Math.random().toString(36).slice(2, 7); if (bad) f.setAttribute('aria-describedby', err.id); else f.removeAttribute('aria-describedby'); }
    if (bad && !first) first = f;
  });
  if (first) first.focus();
  else if (Object.keys(errs).length) {
    const errEl = $(`[data-err="${Object.keys(errs)[0]}"]`, form);
    if (errEl) { errEl.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); errEl.previousElementSibling?.querySelector('button:not(:disabled):not(.cal__nav)')?.focus({ preventScroll: true }); }
  }
  const ok = Object.keys(errs).length === 0;
  if (!ok) staleHandoff(form);
  return ok;
}
function clearErrOnInput(form) {
  form.addEventListener('change', () => staleHandoff(form));
  form.addEventListener('input', e => {
    staleHandoff(form);
    const f = e.target; if (!f.name) return;
    if (f.getAttribute('aria-invalid') === 'true' && f.value.trim()) {
      f.setAttribute('aria-invalid', 'false');
      const s = $(`[data-err="${f.name}"]`, form); if (s) s.textContent = '';
    }
  });
}

/* =========================================================
   SHOP
   ========================================================= */
const shop = { cat: 'all', q: '', sort: 'featured', max: Math.max(...PRODUCTS.map(p => p.price)) };
const priceMaxVal = Math.ceil(Math.max(...PRODUCTS.map(p => p.price)) / 500) * 500;
const priceIn = $('#price');
priceIn.max = priceMaxVal; priceIn.value = priceMaxVal; shop.max = priceMaxVal;
$('#priceMax').textContent = money(priceMaxVal);

function renderCats() {
  const counts = id => id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === id).length;
  const list = [{ id: 'all', name: 'All gear' }, ...CATEGORIES];
  $('#cats').innerHTML = list.map(c => `<li><button type="button" data-cat="${c.id}" aria-pressed="${shop.cat === c.id}">${esc(c.name)}<span>${counts(c.id)}</span></button></li>`).join('');
  $('#catsMobile').innerHTML = list.map(c => `<button type="button" data-cat="${c.id}" aria-pressed="${shop.cat === c.id}">${esc(c.name)}</button>`).join('');
}
function filteredProducts() {
  const q = shop.q.toLowerCase();
  let list = PRODUCTS.filter(p =>
    (shop.cat === 'all' || p.cat === shop.cat) &&
    p.price <= shop.max &&
    (!q || (p.name + ' ' + catName(p.cat) + ' ' + p.desc + ' ' + p.notes.join(' ')).toLowerCase().includes(q)));
  if (shop.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (shop.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (shop.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}
function productCard(p) {
  return `<li class="pcard reveal">
    <button type="button" class="pcard__img" data-view="${p.id}" aria-label="View ${esc(p.name)}">
      ${imgTag(p.img[0], p.alt[0], '(max-width:600px) 50vw, (max-width:1180px) 40vw, 25vw', 'sq')}
      ${p.img[1] ? imgTag(p.img[1], '', '(max-width:600px) 50vw, (max-width:1180px) 40vw, 25vw', 'sq', 'aria-hidden="true"') : ''}
      <span class="pcard__tag mono">Concept</span>
    </button>
    <div class="pcard__body">
      <p class="pcard__cat mono">${esc(catName(p.cat))}</p>
      <h3 class="pcard__name"><button type="button" data-view="${p.id}">${esc(p.name)}</button></h3>
      <p class="pcard__desc">${esc(p.desc)}</p>
      <div class="pcard__foot">
        <p class="price">${money(p.price)}<small>Sample price</small></p>
        <button type="button" class="addbtn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to gear bag">+ Add</button>
      </div>
    </div>
  </li>`;
}
function renderShop() {
  const list = filteredProducts();
  $('#pgrid').innerHTML = list.map(productCard).join('');
  $('#shopEmpty').hidden = list.length > 0;
  $('#shopCount').textContent = `${list.length} of ${PRODUCTS.length} sample products${shop.cat !== 'all' ? ' · ' + catName(shop.cat) : ''}`;
  $('#priceOut').textContent = money(shop.max);
  renderCats();
  observeReveals($('#pgrid'));
}
function setCat(id, scroll) {
  shop.cat = id;
  renderShop();
  if (scroll) goTo('#shop');
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-cat]');
  if (c) setCat(c.dataset.cat);
});
let shopT;
$('#shopSearch').addEventListener('input', e => { clearTimeout(shopT); shopT = setTimeout(() => { shop.q = e.target.value.trim(); renderShop(); }, 140); });
$('#shopSort').addEventListener('change', e => { shop.sort = e.target.value; renderShop(); });
priceIn.addEventListener('input', e => { shop.max = +e.target.value; renderShop(); });
$('#shopReset').addEventListener('click', () => {
  Object.assign(shop, { cat: 'all', q: '', sort: 'featured', max: priceMaxVal });
  $('#shopSearch').value = ''; $('#shopSort').value = 'featured'; priceIn.value = priceMaxVal;
  renderShop();
});

/* ---------- Product dialog ---------- */
const dlgP = $('#dlgProduct');
function openProduct(id) {
  const p = productById(id); if (!p) return;
  let idx = 0;
  dlgP.innerHTML = `
    <button class="dlg__x iconbtn iconbtn--plain" type="button" data-close aria-label="Close product"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="pd">
      <div class="gal">
        <div class="gal__main" id="galMain"></div>
        ${p.img.length > 1 ? `<div class="gal__thumbs" role="group" aria-label="Product images">${p.img.map((k, i) => `<button type="button" data-g="${i}" aria-label="Show image ${i + 1} of ${p.img.length}" aria-current="${i === 0}"><img src="assets/img/${k}-600.webp" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      <div class="pd__info">
        <p class="kicker mono"><b class="blaze"></b>${esc(catName(p.cat))}</p>
        <h2 class="dlg__title" id="dpTitle">${esc(p.name)}</h2>
        <p class="serif" style="font-size:1.12rem;line-height:1.45;color:var(--forest)">${esc(p.desc)}</p>
        <p class="pd__price">${money(p.price)}<small>Illustrative sample price · not a quote</small></p>
        <div class="pd__notes"><h3>Concept notes (sample data)</h3><ul>${p.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>
        <div class="pd__buy">
          <div class="stepper" data-stepper data-min="1" data-max="10"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><input type="number" value="1" min="1" max="10" inputmode="numeric" aria-label="Quantity" id="pdQty"><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>
          <button class="btn btn--ember" type="button" id="pdAdd">Add to gear bag</button>
        </div>
        <p class="pd__fine">Photos are stock images for illustration, not the actual product. No ratings, certifications or technical specifications are claimed.</p>
      </div>
    </div>`;
  const show = i => {
    idx = (i + p.img.length) % p.img.length;
    $('#galMain', dlgP).innerHTML = `${imgTag(p.img[idx], p.alt[idx], '(max-width:980px) 100vw, 560px', 'sq', 'loading="eager"')}<span class="gal__note mono">Stock photo · illustrative</span>${p.img.length > 1 ? `<div class="gal__arrows"><button type="button" data-gdir="-1" aria-label="Previous image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button><button type="button" data-gdir="1" aria-label="Next image"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button></div>` : ''}`;
    $$('[data-g]', dlgP).forEach(b => b.setAttribute('aria-current', String(+b.dataset.g === idx)));
  };
  show(0);
  dlgP.onclick = e => {
    const g = e.target.closest('[data-g]'); if (g) show(+g.dataset.g);
    const a = e.target.closest('[data-gdir]'); if (a) { show(idx + +a.dataset.gdir); $(`[data-gdir="${a.dataset.gdir}"]`, dlgP)?.focus(); }
  };
  dlgP.onkeydown = e => { if (p.img.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.matches('input')) show(idx + (e.key === 'ArrowRight' ? 1 : -1)); };
  initStepper($('[data-stepper]', dlgP));
  $('#pdAdd', dlgP).addEventListener('click', () => {
    addToCart(p.id, +$('#pdQty', dlgP).value || 1);
    closeDlg(dlgP);
  });
  openDlg(dlgP);
}
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if (v) { openProduct(v.dataset.view); return; }
  const a = e.target.closest('[data-add]');
  if (a) {
    addToCart(a.dataset.add, 1);
    if (!a.dataset.label) a.dataset.label = a.textContent;
    a.classList.add('is-added'); a.textContent = '✓ Added';
    setTimeout(() => { if (a.isConnected) { a.classList.remove('is-added'); a.textContent = a.dataset.label; } }, 1400);
  }
});

/* ---------- Cart ---------- */
const CART_KEY = 'wildroam-cart-v1';
let cart = store.get(CART_KEY, []).filter(i => productById(i.id) && i.qty > 0);
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
const cartTotal = () => cart.reduce((s, i) => s + productById(i.id).price * i.qty, 0);
function saveCart() { store.set(CART_KEY, cart); updateCartUI(); }
function addToCart(id, qty = 1) {
  const p = productById(id); if (!p) return;
  const it = cart.find(i => i.id === id);
  if (it) it.qty = Math.min(10, it.qty + qty); else cart.push({ id, qty: Math.min(10, qty) });
  saveCart();
  const b = $('.bagbtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  toast(`${p.name} added to your gear bag.`, { label: 'View bag', fn: openCart });
}
function setQty(id, qty) {
  const it = cart.find(i => i.id === id); if (!it) return;
  if (qty <= 0) cart = cart.filter(i => i.id !== id); else it.qty = Math.min(10, qty);
  saveCart();
}
function updateCartUI() {
  const n = cartCount();
  $$('[data-cart-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
  $$('[data-cart-count-text]').forEach(el => el.textContent = n ? `(${n})` : '');
  $('.bagbtn').setAttribute('aria-label', `Open gear bag, ${n} item${n === 1 ? '' : 's'}`);
  if ($('#dlgCart').open) renderCart();
}
function renderCart() {
  const body = $('#cartBody'), foot = $('#cartFoot');
  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><p class="empty__t">Your bag is empty</p><p>Add gear from the shop or the trip planner.</p><button class="btn btn--line" type="button" data-go="#shop">Browse the gear shop</button></div>`;
    foot.innerHTML = `<button class="btn btn--line btn--block" type="button" data-close>Continue shopping</button>`;
    return;
  }
  body.innerHTML = `<ul role="list">${cart.map(i => { const p = productById(i.id); return `
    <li class="citem">
      <img src="assets/img/${p.img[0]}-600.webp" alt="" loading="lazy">
      <div>
        <p class="citem__c mono">${esc(catName(p.cat))}</p>
        <p class="citem__n">${esc(p.name)}</p>
        <div class="citem__row">
          <div class="stepper stepper--sm" data-cartq="${p.id}"><button type="button" data-q="-1" aria-label="Decrease quantity of ${esc(p.name)}">−</button><input type="number" value="${i.qty}" min="1" max="10" inputmode="numeric" aria-label="Quantity of ${esc(p.name)}"><button type="button" data-q="1" aria-label="Increase quantity of ${esc(p.name)}" ${i.qty >= 10 ? 'disabled' : ''}>+</button></div>
          <span class="citem__p">${money(p.price * i.qty)}</span>
        </div>
        <button type="button" class="citem__rm" data-rm="${p.id}">Remove</button>
      </div>
    </li>`; }).join('')}</ul>`;
  foot.innerHTML = `
    <p class="subtotal"><span>Sample subtotal</span><b>${money(cartTotal())}</b></p>
    <p class="drawer__fine">Illustrative prices only. No payment is taken — this becomes an order request for the shop to confirm.</p>
    <button class="btn btn--ember btn--block" type="button" id="toCheckout">Request this order</button>
    <button class="btn btn--line btn--block" type="button" data-close>Continue shopping</button>`;
}
function openCart() { renderCart(); openDlg($('#dlgCart')); }
$$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
$('#dlgCart').addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) { const id = q.closest('[data-cartq]').dataset.cartq; const it = cart.find(i => i.id === id); setQty(id, it.qty + +q.dataset.q); const again = $(`[data-cartq="${id}"] [data-q="${q.dataset.q}"]`); if (again && !again.disabled) again.focus(); else $(`[data-cartq="${id}"] input`)?.focus(); return; }
  const rm = e.target.closest('[data-rm]');
  if (rm) { const p = productById(rm.dataset.rm); const prev = cart.find(i => i.id === p.id).qty; setQty(p.id, 0); toast(`${p.name} removed.`, { label: 'Undo', fn: () => { cart.push({ id: p.id, qty: prev }); saveCart(); } }); $('#dlgCart .drawer__hd button').focus(); return; }
  if (e.target.closest('#toCheckout')) { closeDlg($('#dlgCart')); openCheckout(); return; }
  const g = e.target.closest('[data-go]'); if (g) goTo(g.dataset.go);
});
$('#dlgCart').addEventListener('change', e => {
  const st = e.target.closest('[data-cartq]');
  if (st) { const v = parseInt(e.target.value, 10); setQty(st.dataset.cartq, isNaN(v) ? 1 : Math.max(1, Math.min(10, v))); }
});

/* ---------- Checkout / order request ---------- */
const coForm = $('#coForm');
clearErrOnInput(coForm);
function renderCheckoutSummary() {
  $('#coItems').innerHTML = cart.map(i => { const p = productById(i.id); return `<li><img src="assets/img/${p.img[0]}-600.webp" alt="" loading="lazy"><span>${esc(p.name)}<small>Qty ${i.qty} × ${money(p.price)}</small></span><b>${money(p.price * i.qty)}</b></li>`; }).join('');
  $('#coTotal').textContent = money(cartTotal());
}
function openCheckout() {
  if (!cart.length) { toast('Your gear bag is empty.'); return; }
  renderCheckoutSummary();
  $('#coHandoff').hidden = true;
  openDlg($('#dlgCheckout'));
}
coForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!cart.length) { toast('Your gear bag is empty.'); return; }
  if (!validate(coForm)) return;
  const f = Object.fromEntries(new FormData(coForm));
  const lines = [
    `${CONFIG.brand} — GEAR ORDER REQUEST (not a confirmed order)`, '',
    ...cart.map(i => { const p = productById(i.id); return `• ${p.name} × ${i.qty} — ${money(p.price * i.qty)} (sample price)`; }),
    `Sample subtotal: ${money(cartTotal())}`, '',
    `Name: ${f.name}`, `Email: ${f.email}`, `Phone / WhatsApp: ${f.phone}`, `Delivery location: ${f.location}`,
    f.notes ? `Notes: ${f.notes}` : '', '',
    'Please confirm product availability, delivery and final order details. No payment has been made.'
  ].filter((l, i, a) => !(l === '' && a[i - 1] === ''));
  renderHandoff($('#coHandoff'), {
    title: 'Order request ready', line: 'Your gear order request is ready. The shop will need to confirm product availability and order details.',
    subject: `${CONFIG.brand} gear order request — ${f.name}`, text: lines.join('\n'), dark: false
  });
  $('#coHandoff').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  $('#coHandoff .btn').focus({ preventScroll: true });
});

/* =========================================================
   DESTINATIONS
   ========================================================= */
const dstate = { q: '', region: '', env: '', adv: '', diff: '' };
const DFILTERS = {
  region: { el: '#fRegion', label: 'Region', opts: [...new Set(DESTINATIONS.map(d => d.region))].map(v => [v, v]) },
  env: { el: '#fEnv', label: 'Environment', opts: [...new Set(DESTINATIONS.map(d => d.env))].map(v => [v, v]) },
  adv: { el: '#fAdv', label: 'Adventure', opts: ADVENTURES.map(a => [a.id, a.name]) },
  diff: { el: '#fDiff', label: 'Difficulty', opts: DIFF.map(v => [v, v]) }
};
Object.values(DFILTERS).forEach(f => { $(f.el).insertAdjacentHTML('beforeend', f.opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')); });
function destMatches(d, st = dstate) {
  const q = st.q.toLowerCase();
  return (!st.region || d.region === st.region) && (!st.env || d.env === st.env) && (!st.adv || d.adv.includes(st.adv)) && (!st.diff || d.diff === st.diff) &&
    (!q || (d.name + ' ' + d.region + ' ' + d.env + ' ' + d.acts.join(' ') + ' ' + d.desc).toLowerCase().includes(q));
}
const diffDots = d => { const n = DIFF.indexOf(d) + 1; return `<span class="diff"><i aria-hidden="true">${[1, 2, 3].map(k => `<b class="${k <= n ? 'on' : ''}"></b>`).join('')}</i>${esc(d)}</span>`; };
function destCard(d) {
  const n = String(DESTINATIONS.indexOf(d) + 1).padStart(2, '0');
  return `<li class="dcard reveal" data-dest="${d.id}">
    <button type="button" class="dcard__img" data-open-dest="${d.id}" aria-label="Explore ${esc(d.name)}">${imgTag(d.img + '-1', d.alt[0], '(max-width:860px) 100vw, 30vw')}<span class="dcard__num" aria-hidden="true">${n}</span></button>
    <div class="dcard__body">
      <p class="dcard__meta mono"><span>${esc(d.region)}</span><span>${esc(d.env)}</span><span>${diffDots(d.diff)}</span></p>
      <h3 class="dcard__name">${esc(d.name)}</h3>
      <p class="dcard__desc">${esc(d.desc)}</p>
      <ul class="acts" aria-label="Suggested activities">${d.acts.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
      <div class="dcard__ctas">
        <button type="button" class="btn btn--ember btn--sm" data-open-dest="${d.id}">Explore destination <i aria-hidden="true">→</i></button>
        <button type="button" class="btn btn--line-light btn--sm" data-book="${d.id}">Request dates</button>
      </div>
    </div>
  </li>`;
}
function renderPins() {
  $('#amapPins').innerHTML = DESTINATIONS.map((d, i) => `
    <g class="pin${destMatches(d) ? '' : ' is-off'}" data-pin="${d.id}" transform="translate(${d.pos[0]} ${d.pos[1]})" tabindex="0" role="button" aria-label="${String(i + 1).padStart(2, '0')} ${esc(d.name)} — ${esc(d.env)}, ${esc(d.region)}">
      <circle class="pin__halo" r="17"/><circle r="11"/><text>${i + 1}</text>
    </g>`).join('');
}
function renderDests() {
  const list = DESTINATIONS.filter(d => destMatches(d));
  $('#dlist').innerHTML = list.map(destCard).join('');
  $('#destEmpty').hidden = list.length > 0;
  $('#destCount').textContent = `${list.length} of ${DESTINATIONS.length} sample campsites`;
  renderPins();
  // active chips
  const chips = Object.entries(DFILTERS).filter(([k]) => dstate[k]).map(([k, f]) => {
    const label = (f.opts.find(o => o[0] === dstate[k]) || [])[1];
    return `<button type="button" class="chip" data-unset="${k}" aria-label="Remove filter ${f.label}: ${esc(label)}"><b>${f.label}:</b> ${esc(label)} ✕</button>`;
  });
  if (dstate.q) chips.unshift(`<button type="button" class="chip" data-unset="q" aria-label="Remove search ${esc(dstate.q)}"><b>Search:</b> “${esc(dstate.q)}” ✕</button>`);
  if (chips.length > 1) chips.push('<button type="button" class="chip chip--clear" data-clear-dest>Clear all</button>');
  $('#destActive').innerHTML = chips.join('');
  if (!list.length) {
    // suggest which single filter to drop
    const keys = ['q', ...Object.keys(DFILTERS)].filter(k => dstate[k]);
    const fix = keys.find(k => DESTINATIONS.some(d => destMatches(d, { ...dstate, [k]: '' })));
    $('#destEmptyHint').textContent = fix ? `Removing the ${fix === 'q' ? 'search' : DFILTERS[fix].label.toLowerCase()} filter would show results.` : 'Try removing a filter.';
  }
  observeReveals($('#dlist'));
}
$('#destSearch').addEventListener('input', e => { dstate.q = e.target.value.trim(); renderDests(); });
$$('[data-dfilter]').forEach(s => s.addEventListener('change', () => { dstate[s.dataset.dfilter] = s.value; renderDests(); }));
function clearDest() { Object.keys(dstate).forEach(k => dstate[k] = ''); $('#destSearch').value = ''; $$('[data-dfilter]').forEach(s => s.value = ''); renderDests(); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-clear-dest]')) { clearDest(); $('#destSearch').focus(); return; }
  const u = e.target.closest('[data-unset]');
  if (u) { const k = u.dataset.unset; dstate[k] = ''; if (k === 'q') $('#destSearch').value = ''; else $(DFILTERS[k].el).value = ''; renderDests(); $('#destSearch').focus(); return; }
  const o = e.target.closest('[data-open-dest]'); if (o) { openDest(o.dataset.openDest); return; }
  const b = e.target.closest('[data-book]'); if (b) { bookCampsite(b.dataset.book); return; }
});
// map interaction
const amap = $('#amap');
amap.addEventListener('click', e => { const p = e.target.closest('[data-pin]'); if (p) openDest(p.dataset.pin); });
amap.addEventListener('keydown', e => { const p = e.target.closest('[data-pin]'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openDest(p.dataset.pin); } });
function hot(id, on) {
  $$(`[data-pin="${id}"]`).forEach(x => x.classList.toggle('is-hot', on));
  $$(`.dcard[data-dest="${id}"]`).forEach(x => x.classList.toggle('is-hot', on));
}
['mouseover', 'focusin'].forEach(ev => document.addEventListener(ev, e => { const t = e.target.closest?.('[data-pin], .dcard'); if (t) hot(t.dataset.pin || t.dataset.dest, true); }));
['mouseout', 'focusout'].forEach(ev => document.addEventListener(ev, e => { const t = e.target.closest?.('[data-pin], .dcard'); if (t) hot(t.dataset.pin || t.dataset.dest, false); }));

/* ---------- Destination dialog ---------- */
const dlgD = $('#dlgDest');
function openDest(id) {
  const d = destById(id); if (!d) return;
  closeDlg(dlgG);
  const n = String(DESTINATIONS.indexOf(d) + 1).padStart(2, '0');
  const guides = GUIDES.filter(g => g.dests.includes(d.id));
  dlgD.innerHTML = `
    <button class="dlg__x iconbtn iconbtn--plain" type="button" data-close aria-label="Close destination"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="dd__hero" id="ddHero"></div>
    <div class="dd__thumbs" role="group" aria-label="Destination gallery">${[1, 2, 3].map(i => `<button type="button" data-dg="${i}" aria-label="Show photo ${i} of 3" aria-current="${i === 1}"><img src="assets/img/${d.img}-${i}-800.webp" alt="" loading="lazy"></button>`).join('')}</div>
    <div class="dd__body">
      <div>
        <p class="dd__desc">${esc(d.desc)}</p>
        <dl class="facts">
          <div><dt>Region</dt><dd>${esc(d.region)}</dd></div>
          <div><dt>Environment</dt><dd>${esc(d.env)}</dd></div>
          <div><dt>General difficulty</dt><dd>${diffDots(d.diff)}</dd></div>
          <div><dt>Suits</dt><dd>${d.adv.map(a => esc(advById(a).name)).join(', ')}</dd></div>
        </dl>
        <div class="dd__block"><h3>Activities</h3><ul class="acts">${d.acts.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
        <div class="dd__block"><h3>General preparation notes</h3><ul>${d.prep.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
      </div>
      <div>
        <div class="dd__block"><h3>What to bring</h3><ul>${d.bring.map(([t, c]) => `<li>${esc(t)} — <button type="button" class="textlink" data-shopcat="${c}">${esc(catName(c))}</button></li>`).join('')}</ul></div>
        ${guides.length ? `<div class="dd__block"><h3>Guides who know it</h3><ul>${guides.map(g => `<li><button type="button" class="textlink" data-open-guide="${g.id}">${esc(g.name)}</button> <span style="color:var(--stone)">(concept profile)</span></li>`).join('')}</ul></div>` : ''}
        <div class="dd__ctas">
          <button type="button" class="btn btn--ember" data-book="${d.id}">Request this campsite</button>
          <button type="button" class="btn btn--line" data-plan-dest="${d.id}">Plan a trip here</button>
        </div>
        <p class="dd__fine">Concept example. No operator, facility, permit, capacity, price or availability is implied. Photos are stock images, not this campsite.</p>
      </div>
    </div>`;
  const show = i => {
    $('#ddHero', dlgD).innerHTML = `${imgTag(`${d.img}-${i}`, d.alt[i - 1], '100vw', 'land', 'loading="eager"')}<div class="dd__head"><span class="dd__num">Field Atlas · Nº ${n} · ${esc(d.env)}</span><h2 class="dlg__title" id="ddTitle">${esc(d.name)}</h2></div>`;
    $$('[data-dg]', dlgD).forEach(b => b.setAttribute('aria-current', String(+b.dataset.dg === i)));
  };
  show(1);
  dlgD.onclick = e => { const g = e.target.closest('[data-dg]'); if (g) show(+g.dataset.dg); };
  openDlg(dlgD);
}
document.addEventListener('click', e => {
  const s = e.target.closest('[data-shopcat]'); if (s) { setCat(s.dataset.shopcat, true); return; }
  const pd = e.target.closest('[data-plan-dest]'); if (pd) { planner.set({ dest: pd.dataset.planDest }); planner.go(planner.state.adv ? 2 : 0); goTo('#plan'); return; }
});

/* ---------- Campsite booking request ---------- */
const campForm = $('#campForm');
clearErrOnInput(campForm);
$('#campSite').insertAdjacentHTML('beforeend', DESTINATIONS.map(d => `<option value="${d.id}">${esc(d.name)} — ${esc(d.env)}</option>`).join(''));
const campCal = new RangeCal($('#campCal'), { onChange: () => { updateCampTicket(); staleHandoff(campForm); $('[data-err="dates"]', campForm).textContent = ''; } });
cals.push(campCal);
function updateCampTicket() {
  const f = new FormData(campForm);
  const d = destById(f.get('campsite'));
  const row = (k, v) => `<div><dt>${k}</dt><dd class="${v ? '' : 'is-empty'}">${v ? esc(v) : 'Not set'}</dd></div>`;
  $('#campTicket').innerHTML = [
    row('Campsite', d && d.name), row('Arrival', fmtDate(campCal.start)), row('Departure', fmtDate(campCal.end)),
    row('Nights', campCal.start && campCal.end ? String(nights(campCal.start, campCal.end)) : ''),
    row('Guests', f.get('guests')), row('Tents', f.get('tents'))
  ].join('');
  $('#campHandoff').hidden = true;
}
campForm.addEventListener('input', updateCampTicket);
campForm.addEventListener('change', updateCampTicket);
updateCampTicket();
function bookCampsite(id) {
  $('#campSite').value = id;
  updateCampTicket();
  goTo('#book');
  setTimeout(() => $('.cal__d:not(:disabled)', $('#campCal'))?.focus({ preventScroll: true }), reduceMotion ? 80 : 700);
}
campForm.addEventListener('submit', e => {
  e.preventDefault();
  const extra = {};
  if (!campCal.start) extra.dates = 'Please choose an arrival date.';
  else if (!campCal.end) extra.dates = 'Please choose a departure date after your arrival.';
  if (!validate(campForm, extra)) return;
  const f = Object.fromEntries(new FormData(campForm));
  const d = destById(f.campsite);
  const text = [
    `${CONFIG.brand} — CAMPSITE BOOKING REQUEST (not a reservation)`, '',
    `Campsite: ${d.name} (${d.region} · ${d.env}) — concept example`,
    `Preferred arrival: ${fmtDate(campCal.start)}`, `Preferred departure: ${fmtDate(campCal.end)} (${nights(campCal.start, campCal.end)} nights)`,
    `Guests: ${f.guests}`, `Tents / camping units: ${f.tents}`, '',
    `Name: ${f.name}`, `Email: ${f.email}`, `Phone / WhatsApp: ${f.phone}`,
    f.notes ? `Notes: ${f.notes}` : '', '',
    'Please confirm availability, access and any conditions. These are preferred dates only.'
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  renderHandoff($('#campHandoff'), { title: 'Request ready', line: 'Your preferred camping dates are ready to request. The campsite team will need to confirm availability.', subject: `${CONFIG.brand} campsite request — ${d.name}`, text });
  $('#campHandoff .btn').focus();
});

/* =========================================================
   GUIDES
   ========================================================= */
const gstate = { cat: '', region: '', trip: '', format: '', level: '' };
const GOPTS = { cat: GUIDE_CATS, region: [...new Set(GUIDES.flatMap(g => g.regions))], trip: TRIP_TYPES, format: FORMATS.map(f => f), level: LEVELS };
$$('[data-gfilter]').forEach(s => {
  const k = s.dataset.gfilter;
  s.insertAdjacentHTML('beforeend', GOPTS[k].map(v => `<option value="${esc(v)}">${esc(k === 'format' ? v + ' trips' : v)}</option>`).join(''));
  s.addEventListener('change', () => { gstate[k] = s.value; renderGuides(); });
});
const guideMatches = g => (!gstate.cat || g.cats.includes(gstate.cat)) && (!gstate.region || g.regions.includes(gstate.region)) && (!gstate.trip || g.trips.includes(gstate.trip)) && (!gstate.format || g.formats.includes(gstate.format)) && (!gstate.level || g.levels.includes(gstate.level));
function renderGuides() {
  const list = GUIDES.filter(guideMatches);
  $('#ggrid').innerHTML = list.map(g => `
    <li class="gcard reveal">
      <button type="button" class="gcard__img" data-open-guide="${g.id}" aria-label="View ${esc(g.name)}'s profile">${imgTag(g.img, g.alt, '(max-width:600px) 100vw, (max-width:980px) 50vw, 33vw', 'sq')}<span class="gcard__flag mono">Concept profile</span></button>
      <div class="gcard__body">
        <h3 class="gcard__name">${esc(g.name)}</h3>
        <p class="gcard__role">${esc(g.role)}</p>
        <p class="gcard__meta mono">${esc(g.regions.join(' · '))}</p>
        <ul class="tags" aria-label="Guiding interests">${g.cats.slice(0, 3).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        <div class="gcard__ctas">
          <button type="button" class="btn btn--dark btn--sm" data-open-guide="${g.id}">View profile</button>
          <button type="button" class="btn btn--line btn--sm" data-req-guide="${g.id}">Request</button>
        </div>
      </div>
    </li>`).join('');
  $('#guideEmpty').hidden = list.length > 0;
  $('#guideCount').textContent = `${list.length} of ${GUIDES.length} illustrative guide profiles`;
  observeReveals($('#ggrid'));
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-clear-guides]')) { Object.keys(gstate).forEach(k => gstate[k] = ''); $$('[data-gfilter]').forEach(s => s.value = ''); renderGuides(); return; }
  const o = e.target.closest('[data-open-guide]'); if (o) { openGuide(o.dataset.openGuide); return; }
  const r = e.target.closest('[data-req-guide]'); if (r) { requestGuide(r.dataset.reqGuide); return; }
});
const dlgG = $('#dlgGuide');
function openGuide(id) {
  const g = guideById(id); if (!g) return;
  closeDlg(dlgD);
  dlgG.innerHTML = `
    <button class="dlg__x iconbtn iconbtn--plain" type="button" data-close aria-label="Close profile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="gd">
      <div class="gd__img">${imgTag(g.img, g.alt, '(max-width:980px) 100vw, 460px', 'sq', 'loading="eager"')}</div>
      <div class="gd__info">
        <p class="kicker mono"><b class="blaze"></b>${esc(g.role)}</p>
        <h2 class="dlg__title" id="dgTitle">${esc(g.name)}</h2>
        <p class="gd__flag mono">Illustrative concept profile · fictional person · stock photo of a model</p>
        <p class="gd__intro">${esc(g.intro)}</p>
        <dl class="facts">
          <div><dt>Guiding interests</dt><dd>${esc(g.cats.join(', '))}</dd></div>
          <div><dt>Regions (concept)</dt><dd>${esc(g.regions.join(', '))}</dd></div>
          <div><dt>Preferred trip types</dt><dd>${esc(g.trips.join(', '))}</dd></div>
          <div><dt>Format</dt><dd>${esc(g.formats.join(' or '))}</dd></div>
          <div><dt>Pace / level</dt><dd>${esc(g.levels.join(', '))}</dd></div>
          <div><dt>Languages (sample)</dt><dd>${esc(g.langs.join(', '))}</dd></div>
        </dl>
        <div class="dd__block"><h3>Sample destinations</h3><ul>${g.dests.map(id => `<li><button type="button" class="textlink" data-open-dest="${id}">${esc(destById(id).name)}</button></li>`).join('')}</ul></div>
        <div class="dd__ctas"><button type="button" class="btn btn--ember" data-req-guide="${g.id}">Request this guide</button></div>
        <p class="dd__fine">No licence, qualification, certification, membership or years of experience is claimed. Availability is not shown or confirmed.</p>
      </div>
    </div>`;
  openDlg(dlgG);
}

/* ---------- Guide request ---------- */
const guideForm = $('#guideForm');
clearErrOnInput(guideForm);
$('#greqGuide').insertAdjacentHTML('beforeend', GUIDES.map(g => `<option value="${g.id}">${esc(g.name)} (concept profile)</option>`).join(''));
$('#greqTrip').insertAdjacentHTML('beforeend', TRIP_TYPES.map(t => `<option>${t}</option>`).join('') + '<option>Private guided trip</option><option>Group expedition</option>');
$('#greqDest').insertAdjacentHTML('beforeend', DESTINATIONS.map(d => `<option value="${d.id}">${esc(d.name)}</option>`).join(''));
$('#greqLevel').insertAdjacentHTML('beforeend', LEVELS.map(l => `<option>${l}</option>`).join(''));
$('#greqLang').insertAdjacentHTML('beforeend', LANGS.map(l => `<option>${l}</option>`).join(''));
const guideCal = new RangeCal($('#guideCal'), { onChange: () => { updateGuideTicket(); staleHandoff(guideForm); $('[data-err="dates"]', guideForm).textContent = ''; } });
cals.push(guideCal);
function updateGuideTicket() {
  const f = new FormData(guideForm);
  const g = guideById(f.get('guide')), d = destById(f.get('destination'));
  const row = (k, v, empty = 'Not set') => `<div><dt>${k}</dt><dd class="${v ? '' : 'is-empty'}">${v ? esc(v) : empty}</dd></div>`;
  $('#guideTicket').innerHTML = [
    row('Guide', g ? g.name : 'No preference'), row('Trip type', f.get('trip')), row('Destination', d ? d.name : '', 'Not sure yet'),
    row('Start', fmtDate(guideCal.start)), row('End', fmtDate(guideCal.end), guideCal.start ? 'Not specified' : 'Not set'),
    row('People', f.get('participants')), row('Level', f.get('level'), 'Any'), row('Language', f.get('language'), 'No preference')
  ].join('');
  $('#guideHandoff').hidden = true;
}
guideForm.addEventListener('input', updateGuideTicket);
guideForm.addEventListener('change', updateGuideTicket);
updateGuideTicket();
function requestGuide(id) {
  $('#greqGuide').value = id;
  const g = guideById(id);
  if (g && g.dests.length && !$('#greqDest').value) $('#greqDest').value = '';
  updateGuideTicket();
  goTo('#guide-request');
}
guideForm.addEventListener('submit', e => {
  e.preventDefault();
  const extra = {};
  if (!guideCal.start) extra.dates = 'Please choose a preferred start date.';
  if (!validate(guideForm, extra)) return;
  const f = Object.fromEntries(new FormData(guideForm));
  const g = guideById(f.guide), d = destById(f.destination);
  const text = [
    `${CONFIG.brand} — GUIDE REQUEST (not a reservation)`, '',
    `Guide: ${g ? g.name + ' (concept profile)' : 'No preference'}`, `Trip type: ${f.trip}`, `Preferred destination: ${d ? d.name : 'Not sure yet'}`,
    `Preferred start: ${fmtDate(guideCal.start)}`, `Preferred end: ${guideCal.end ? fmtDate(guideCal.end) : 'Not specified'}`,
    `Participants: ${f.participants}`, `Experience level preference: ${f.level || 'Any'}`, `Preferred language: ${f.language || 'No preference'}`, '',
    `Name: ${f.name}`, `Email: ${f.email}`, `Phone / WhatsApp: ${f.phone}`,
    f.notes ? `Trip notes: ${f.notes}` : '', '',
    'This is a guide request. Please confirm guide availability and trip details.'
  ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  renderHandoff($('#guideHandoff'), { title: 'Request ready', line: 'This is a guide request. The guide or adventure team will need to confirm the details.', subject: `${CONFIG.brand} guide request — ${f.name}`, text });
  $('#guideHandoff .btn').focus();
});

/* =========================================================
   PLANNER
   ========================================================= */
const STEPS = ['Adventure', 'Destination', 'Dates', 'Guide', 'Gear', 'Review'];
const planner = {
  state: store.get('wildroam-plan-v1', null) || { adv: '', dest: '', start: null, end: null, guests: 2, guide: '', step: 0, extraCats: [] },
  cal: null,
  save() { const s = { ...this.state }; store.set('wildroam-plan-v1', s); },
  set(patch) { Object.assign(this.state, patch); this.save(); this.renderSheet(); this.renderSteps(); },
  dates() { return { s: this.state.start ? new Date(this.state.start) : null, e: this.state.end ? new Date(this.state.end) : null }; },
  gearCats() {
    const a = advById(this.state.adv), d = destById(this.state.dest);
    const cats = [...(a ? a.gear : [])];
    if (d) d.bring.forEach(([, c]) => { if (!cats.includes(c)) cats.push(c); });
    return cats.slice(0, 7);
  },
  canGo(i) {
    if (i <= 0) return true;
    if (i >= 1 && !this.state.adv) return false;
    if (i >= 2 && !this.state.dest) return false;
    if (i >= 3 && !(this.state.start && this.state.end)) return false;
    return true;
  },
  go(i) {
    if (!this.canGo(i)) return;
    this.state.step = i; this.save();
    this.render();
  },
  renderSteps() {
    $('#psteps').innerHTML = STEPS.map((s, i) => `<li><button type="button" data-pstep="${i}" class="${i === this.state.step ? 'is-current' : ''} ${i < this.state.step && this.canGo(i + 1) ? 'is-done' : ''}" ${this.canGo(i) ? '' : 'disabled'} aria-current="${i === this.state.step ? 'step' : 'false'}" aria-label="Step ${i + 1}: ${s}"><span class="ps__n">${i + 1}</span>${s}</button></li>`).join('');
    $('#pPos').textContent = `Step ${this.state.step + 1} of ${STEPS.length} · ${STEPS[this.state.step]}`;
    $('#pBack').disabled = this.state.step === 0;
    const nx = $('#pNext');
    nx.hidden = this.state.step === STEPS.length - 1;
    nx.disabled = !this.canGo(this.state.step + 1);
    nx.textContent = this.state.step === STEPS.length - 2 ? 'Review plan →' : 'Next →';
  },
  renderSheet() {
    const st = this.state, a = advById(st.adv), d = destById(st.dest), g = guideById(st.guide), { s, e } = this.dates();
    const row = (k, v, empty = 'Not chosen yet') => `<div><dt>${k}</dt><dd class="${v ? '' : 'is-empty'}">${v ? esc(v) : empty}</dd></div>`;
    $('#psheet').innerHTML = [
      row('Adventure', a && a.name), row('Destination', d && d.name),
      row('Dates', s && e ? `${fmtDate(s)} → ${fmtDate(e)}` : ''),
      row('Guests', String(st.guests)),
      row('Guide', st.guide === 'none' ? 'No guide needed' : st.guide === 'any' ? 'Yes — any suitable guide' : g ? g.name + ' (concept)' : ''),
      row('Suggested gear', st.adv ? this.gearCats().map(catName).join(', ') : '')
    ].join('');
  },
  panel() {
    const st = this.state;
    switch (st.step) {
      case 0: return `<h3 class="ppanel__h">Choose an adventure</h3><p class="ppanel__sub">What kind of trip are you dreaming about? This shapes the destinations and gear we suggest.</p>
        <div class="opts" role="radiogroup" aria-label="Adventure type">${ADVENTURES.map(a => `<button type="button" class="opt" role="radio" aria-checked="${st.adv === a.id}" data-padv="${a.id}"><b>${esc(a.name)}</b><span>${esc(a.blurb)}</span></button>`).join('')}</div>`;
      case 1: {
        const sorted = [...DESTINATIONS].sort((x, y) => (+y.adv.includes(st.adv)) - (+x.adv.includes(st.adv)));
        return `<h3 class="ppanel__h">Choose a destination</h3><p class="ppanel__sub">Sample campsites that suit <b>${esc(advById(st.adv)?.name || 'your adventure')}</b> come first. All are fictional concept examples.</p>
        <div class="opts opts--dest" role="radiogroup" aria-label="Destination">${sorted.map(d => { const fit = d.adv.includes(st.adv); return `<button type="button" class="opt opt--img${fit ? '' : ' is-dim'}" role="radio" aria-checked="${st.dest === d.id}" data-pdest="${d.id}"><img src="assets/img/${d.img}-1-800.webp" alt="" loading="lazy"><span class="opt__t">${fit ? '<small>Good match</small>' : ''}<b>${esc(d.name)}</b><span>${esc(d.env)} · ${esc(d.diff)}</span></span></button>`; }).join('')}</div>
        ${st.dest ? `<div class="plinks"><button type="button" class="btn btn--line-light btn--sm" data-open-dest="${st.dest}">View destination details</button></div>` : ''}`;
      }
      case 2: return `<h3 class="ppanel__h">Select preferred dates</h3><p class="ppanel__sub">Pick a start and an end date. These are preferences for your enquiry — no availability is shown or held.</p>
        <div id="pCal"></div>
        <div class="prow"><div class="fld"><span class="fld__l" id="lbl-pg">Guests</span><div class="stepper" data-stepper data-min="1" data-max="20"><button type="button" data-step="-1" aria-label="Fewer guests">−</button><input type="number" id="pGuests" value="${st.guests}" min="1" max="20" inputmode="numeric" aria-labelledby="lbl-pg"><button type="button" data-step="1" aria-label="More guests">+</button></div></div></div>`;
      case 3: {
        const d = destById(st.dest);
        const fits = GUIDES.filter(g => g.dests.includes(st.dest));
        const opt = (id, b, s) => `<button type="button" class="opt" role="radio" aria-checked="${st.guide === id}" data-pguide="${id}"><b>${b}</b><span>${s}</span></button>`;
        return `<h3 class="ppanel__h">Do you need a guide?</h3><p class="ppanel__sub">Choose no guide, any suitable guide, or a specific concept profile who knows ${esc(d ? d.name : 'the area')}.</p>
        <div class="opts" role="radiogroup" aria-label="Guide preference">${opt('none', 'No guide', 'We’ll find our own way.')}${opt('any', 'Any suitable guide', 'Match us with someone who knows the terrain.')}${(fits.length ? fits : GUIDES.slice(0, 2)).map(g => opt(g.id, esc(g.name), esc(g.role) + ' · concept profile')).join('')}</div>`;
      }
      case 4: {
        const cats = this.gearCats();
        const prods = PRODUCTS.filter(p => cats.includes(p.cat)).slice(0, 6);
        return `<h3 class="ppanel__h">Recommended gear</h3><p class="ppanel__sub">Suggested categories for ${esc(advById(st.adv)?.name || 'this trip')}${destById(st.dest) ? ' at ' + esc(destById(st.dest).name) : ''}. Browse them, or add a few pieces to your gear bag now.</p>
        <div class="gearrec">
          <div class="gearrec__cats">${cats.map(c => `<button type="button" data-shopcat="${c}">${esc(catName(c))} →</button>`).join('')}</div>
          <ul class="minis" role="list">${prods.map(p => `<li class="mini"><img src="assets/img/${p.img[0]}-600.webp" alt="" loading="lazy"><div><b>${esc(p.name)}</b><span>${money(p.price)} · sample</span><br><button type="button" class="textlink" data-add="${p.id}">+ Add to bag</button> · <button type="button" class="textlink" data-view="${p.id}">View</button></div></li>`).join('')}</ul>
        </div>`;
      }
      case 5: {
        const a = advById(st.adv), d = destById(st.dest), g = guideById(st.guide), { s, e } = this.dates();
        const r = (k, v, step) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button type="button" class="textlink" data-pstep="${step}">Edit</button></div>`;
        return `<h3 class="ppanel__h">Review your adventure plan</h3><p class="ppanel__sub">Check the details, then send it as one enquiry. Campsite, guide and gear are each confirmed separately — nothing is reserved together automatically.</p>
        <dl class="review">
          ${r('Adventure', a ? a.name : '—', 0)}${r('Destination', d ? d.name : '—', 1)}
          ${r('Preferred dates', s && e ? `${fmtDate(s)} → ${fmtDate(e)}` : '—', 2)}${r('Guests', String(st.guests), 2)}
          ${r('Guide', st.guide === 'none' ? 'No guide needed' : st.guide === 'any' ? 'Any suitable guide' : g ? g.name + ' (concept profile)' : 'Not decided', 3)}
          ${r('Suggested gear', this.gearCats().map(catName).join(', '), 4)}
          ${r('Gear bag', cart.length ? `${cartCount()} item${cartCount() === 1 ? '' : 's'} · ${money(cartTotal())} sample subtotal` : 'Empty', 4)}
        </dl>
        <div class="plinks">
          ${d ? `<button type="button" class="btn btn--line-light btn--sm" data-open-dest="${d.id}">View destination</button>` : ''}
          <button type="button" class="btn btn--line-light btn--sm" data-shopcat="${this.gearCats()[0] || 'all'}">Browse recommended gear</button>
        </div>
        <form id="pForm" novalidate>
          <div class="pcontact">
            <label class="fld"><span class="fld__l">Full name <em>*</em></span><input name="name" autocomplete="name" required><span class="fld__err" data-err="name"></span></label>
            <label class="fld"><span class="fld__l">Email <em>*</em></span><input name="email" type="email" autocomplete="email" required><span class="fld__err" data-err="email"></span></label>
            <label class="fld"><span class="fld__l">Phone / WhatsApp <em>*</em></span><input name="phone" type="tel" autocomplete="tel" required><span class="fld__err" data-err="phone"></span></label>
            <label class="fld fld--wide"><span class="fld__l">Anything else? <small>(optional)</small></span><textarea name="notes" rows="2"></textarea></label>
          </div>
          <div class="plinks"><button type="submit" class="btn btn--ember">Prepare trip enquiry</button></div>
          <div class="handoff" id="pHandoff" hidden></div>
        </form>`;
      }
    }
  },
  render(focus = true) {
    const p = $('#ppanel');
    p.innerHTML = this.panel();
    p.classList.remove('is-enter'); void p.offsetWidth; p.classList.add('is-enter');
    this.renderSteps(); this.renderSheet();
    if (this.state.step === 2) {
      const { s, e } = this.dates();
      this.cal = new RangeCal($('#pCal'), { dark: true, startLabel: 'Start', endLabel: 'End', start: s, end: e, onChange: c => this.set({ start: c.start ? +c.start : null, end: c.end ? +c.end : null }) });
      cals.push(this.cal);
      const st = $('[data-stepper]', p); initStepper(st);
      $('#pGuests').addEventListener('input', ev => this.set({ guests: Math.max(1, Math.min(20, parseInt(ev.target.value, 10) || 1)) }));
    }
    if (this.state.step === 5) {
      const form = $('#pForm'); clearErrOnInput(form);
      form.addEventListener('submit', ev => { ev.preventDefault(); if (validate(form)) this.submit(form); });
    }
    if (focus) p.focus({ preventScroll: true });
  },
  submit(form) {
    const st = this.state, f = Object.fromEntries(new FormData(form));
    const a = advById(st.adv), d = destById(st.dest), g = guideById(st.guide), { s, e } = this.dates();
    const text = [
      `${CONFIG.brand} — TRIP ENQUIRY (front-end plan, nothing reserved)`, '',
      `Adventure: ${a.name}`, `Destination: ${d.name} (${d.env}) — concept example`,
      `Preferred dates: ${fmtDate(s)} → ${fmtDate(e)} (${nights(s, e)} nights)`, `Guests: ${st.guests}`,
      `Guide: ${st.guide === 'none' ? 'No guide needed' : st.guide === 'any' ? 'Any suitable guide' : g ? g.name + ' (concept profile)' : 'Not decided'}`,
      `Suggested gear categories: ${this.gearCats().map(catName).join(', ')}`,
      cart.length ? `Gear bag: ${cart.map(i => `${productById(i.id).name} × ${i.qty}`).join('; ')} (sample subtotal ${money(cartTotal())})` : 'Gear bag: empty', '',
      `Name: ${f.name}`, `Email: ${f.email}`, `Phone / WhatsApp: ${f.phone}`, f.notes ? `Notes: ${f.notes}` : '', '',
      'Please confirm each part separately — campsite availability, guide availability and gear.'
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n');
    renderHandoff($('#pHandoff'), { title: 'Trip enquiry ready', line: 'Your plan is ready to send. Each part — campsite, guide and gear — will need to be confirmed separately.', subject: `${CONFIG.brand} trip enquiry — ${d.name}`, text });
    $('#pHandoff .btn').focus();
  }
};
// restore sanity
if (planner.state.start && planner.state.start < +today0()) { planner.state.start = null; planner.state.end = null; }
if (!planner.canGo(planner.state.step)) planner.state.step = 0;
document.addEventListener('click', e => {
  const s = e.target.closest('[data-pstep]'); if (s && !s.disabled) { planner.go(+s.dataset.pstep); return; }
  const a = e.target.closest('[data-padv]'); if (a) { planner.set({ adv: a.dataset.padv }); planner.render(false); $(`[data-padv="${a.dataset.padv}"]`)?.focus(); return; }
  const d = e.target.closest('[data-pdest]'); if (d) { planner.set({ dest: d.dataset.pdest }); planner.render(false); $(`[data-pdest="${d.dataset.pdest}"]`)?.focus(); return; }
  const g = e.target.closest('[data-pguide]'); if (g) { planner.set({ guide: g.dataset.pguide }); planner.render(false); $(`[data-pguide="${g.dataset.pguide}"]`)?.focus(); return; }
});
$('#pBack').addEventListener('click', () => planner.go(planner.state.step - 1));
$('#pNext').addEventListener('click', () => {
  if (planner.state.step === 3 && !planner.state.guide) planner.set({ guide: 'none' });
  planner.go(planner.state.step + 1);
  $('#planner').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
});
// radio-group arrow keys inside planner
$('#ppanel').addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
  const btn = e.target.closest('[role="radio"]'); if (!btn) return;
  const all = $$('[role="radio"]', btn.parentElement); const i = all.indexOf(btn);
  const n = all[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length];
  e.preventDefault(); n.focus();
});

/* =========================================================
   JOURNAL
   ========================================================= */
const words = a => a.body.flatMap(([t, v]) => t === 'ul' ? v : [v]).join(' ').split(/\s+/).length;
const readMins = a => Math.max(1, Math.round(words(a) / 200));
$('#jgrid').innerHTML = ARTICLES.map((a, i) => `
  <li class="jcard reveal">
    <button type="button" data-article="${a.id}">
      <span class="jcard__img">${imgTag(a.img, '', i === 0 ? '(max-width:980px) 100vw, 66vw' : '(max-width:600px) 100vw, (max-width:980px) 50vw, 33vw')}<span class="jcard__cat mono">${esc(a.cat)}</span></span>
      <span class="jcard__body">
        <span class="jcard__t">${esc(a.title)}</span>
        <span class="jcard__ex">${esc(a.ex)}</span>
        <span class="jcard__meta mono"><span>${readMins(a)} min read · ${words(a)} words</span><b>Read article →</b></span>
      </span>
    </button>
  </li>`).join('');
const dlgA = $('#dlgArticle');
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id); if (!a) return;
  const body = a.body.map(([t, v]) => t === 'p' ? `<p>${esc(v)}</p>` : t === 'h' ? `<h3>${esc(v)}</h3>` : `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('');
  dlgA.innerHTML = `
    <button class="dlg__x iconbtn iconbtn--plain" type="button" data-close aria-label="Close article"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="art__img">${imgTag(a.img, '', '780px', 'land', 'loading="eager"')}</div>
    <article class="art__body">
      <p class="kicker mono"><b class="blaze"></b>Field Journal · ${esc(a.cat)}</p>
      <h2 class="dlg__title" id="daTitle">${esc(a.title)}</h2>
      <p class="art__meta mono"><span>${readMins(a)} min read</span><span>WILDROAM editorial (concept)</span></p>
      <div class="art__text">${body}</div>
      <p class="art__caveat">General information only, written for a concept site — not professional safety advice. Always check local conditions, rules and official guidance, and follow the maker’s instructions for any equipment.</p>
    </article>`;
  openDlg(dlgA);
}
document.addEventListener('click', e => { const a = e.target.closest('[data-article]'); if (a) openArticle(a.dataset.article); });

/* =========================================================
   SEARCH
   ========================================================= */
const dlgS = $('#dlgSearch'), sIn = $('#srchInput');
function searchAll(q) {
  q = q.toLowerCase().trim();
  if (!q) return null;
  const has = s => s.toLowerCase().includes(q);
  return {
    Gear: PRODUCTS.filter(p => has(p.name + ' ' + catName(p.cat) + ' ' + p.desc)).map(p => ({ k: 'p', id: p.id, img: p.img[0] + '-600', t: p.name, s: catName(p.cat) + ' · ' + money(p.price) })),
    Campsites: DESTINATIONS.filter(d => has(d.name + ' ' + d.region + ' ' + d.env + ' ' + d.acts.join(' '))).map(d => ({ k: 'd', id: d.id, img: d.img + '-1-800', t: d.name, s: d.env + ' · ' + d.region })),
    Guides: GUIDES.filter(g => has(g.name + ' ' + g.role + ' ' + g.cats.join(' ') + ' ' + g.regions.join(' '))).map(g => ({ k: 'g', id: g.id, img: g.img + '-600', t: g.name, s: g.role + ' · concept profile' })),
    Journal: ARTICLES.filter(a => has(a.title + ' ' + a.cat + ' ' + a.ex)).map(a => ({ k: 'a', id: a.id, img: a.img + '-800', t: a.title, s: a.cat }))
  };
}
function renderSearch() {
  const r = searchAll(sIn.value);
  const box = $('#srchRes');
  if (!r) {
    box.innerHTML = `<p class="srch__hint">Search the gear shop, campsites, guide profiles and Field Journal.</p><div class="srch__quick">${['tent', 'lantern', 'forest', 'lake', 'mountain', 'packing'].map(w => `<button type="button" data-q="${w}">${w}</button>`).join('')}</div>`;
    return;
  }
  const groups = Object.entries(r).filter(([, v]) => v.length);
  box.innerHTML = groups.length ? groups.map(([g, items]) => `<div class="srch__grp"><h3 class="mono">${g}</h3>${items.map(it => `<button type="button" class="srch__item" data-res="${it.k}:${it.id}"><img src="assets/img/${it.img}.webp" alt="" loading="lazy"><span><b>${esc(it.t)}</b><span>${esc(it.s)}</span></span><span aria-hidden="true">→</span></button>`).join('')}</div>`).join('')
    : `<p class="srch__hint">Nothing found for “${esc(sIn.value)}”. Try “tent”, “forest” or “guide”.</p>`;
}
$$('[data-open-search]').forEach(b => b.addEventListener('click', () => { renderSearch(); openDlg(dlgS); sIn.focus(); sIn.select(); }));
sIn.addEventListener('input', renderSearch);
dlgS.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'); if (q) { sIn.value = q.dataset.q; renderSearch(); sIn.focus(); return; }
  const r = e.target.closest('[data-res]'); if (!r) return;
  const [k, id] = r.dataset.res.split(':');
  closeDlg(dlgS);
  ({ p: openProduct, d: openDest, g: openGuide, a: openArticle })[k](id);
});
addEventListener('keydown', e => {
  if ((e.key === '/' && !e.target.closest('input, textarea, select')) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
    if ($$('dialog').some(d => d.open)) return;
    e.preventDefault(); $('[data-open-search]').click();
  }
});

/* =========================================================
   FAQ tabs
   ========================================================= */
const tabs = $$('.faqtabs [role="tab"]');
function selectTab(t) {
  tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    selectTab(n); n.focus();
  });
});

/* =========================================================
   Footer, legal placeholders, misc
   ========================================================= */
$('#ftrCats').innerHTML = CATEGORIES.slice(0, 6).map(c => `<li><button type="button" data-shopcat="${c.id}">${esc(c.name)}</button></li>`).join('');
$('#ftrDests').innerHTML = DESTINATIONS.map(d => `<li><button type="button" data-open-dest="${d.id}">${esc(d.name)}</button></li>`).join('');
const ph = (v, l) => v ? esc(v) : `<span class="ph">${l} — to be added</span>`;
$('#ftrContact').innerHTML = `
  <li>${CONFIG.email ? `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>` : ph('', 'Email')}</li>
  <li>${CONFIG.whatsapp ? `<a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>` : ph('', 'WhatsApp')}</li>
  <li>${ph(CONFIG.phone, 'Phone')}</li>
  <li>${ph(CONFIG.address, 'Address')}</li>
  ${CONFIG.instagram ? `<li><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">Instagram</a></li>` : ''}`;
$('#yr').textContent = new Date().getFullYear();
const LEGAL = {
  privacy: ['Privacy (placeholder)', 'WILDROAM is a portfolio concept. This site has no backend: form details are never sent to a server. Your gear bag and trip plan are stored only in this browser’s local storage, and you can clear them at any time by clearing site data.', 'If you choose WhatsApp or email, your device opens that app with the summary for you to review — nothing is sent until you send it yourself. A real privacy policy would be added before launch.'],
  terms: ['Terms (placeholder)', 'All products, prices, campsites, guides and articles on this site are illustrative sample content for a fictional company. Nothing here is an offer, a quote, a reservation or professional advice.', 'Real terms of sale and booking conditions would be added before launch.']
};
document.addEventListener('click', e => {
  const l = e.target.closest('[data-legal]'); if (!l) return;
  e.preventDefault();
  const [t, ...ps] = LEGAL[l.dataset.legal];
  const d = $('#dlgLegal');
  d.innerHTML = `<div class="dlg__in"><button class="dlg__x iconbtn iconbtn--plain" type="button" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2 class="dlg__title" id="dlTitle">${t}</h2>${ps.map(p => `<p>${esc(p)}</p>`).join('')}</div>`;
  openDlg(d);
});
// in-page anchor links close any open dialogs first
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href') === '#' || a.hasAttribute('data-legal')) return;
  if ($$('dialog').some(d => d.open)) { e.preventDefault(); goTo(a.getAttribute('href')); }
});

/* ---------- Init ---------- */
renderShop();
renderDests();
renderGuides();
planner.render(false);
updateCartUI();
})();
