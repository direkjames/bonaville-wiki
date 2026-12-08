// Edit this file to change what the wiki says. Run `node tools/check.js` afterwards.
// Mod entry: [name, jar file prefix, what it adds, how to start, official link]
// Links: 'cf:slug' CurseForge, 'mr:slug' Modrinth, a full https address, or empty for a CurseForge search.

const CATEGORIES = [
  { id: 'create', name: 'Create and automation', intro: 'Machines that run on spinning shafts and gears: crushing, pressing, farming and trains.', mods: [
    ['Create', 'create-1.21', 'The base mod. Water wheels and windmills turn shafts, belts and machines that process items for you. It also has trains and moving contraptions.', 'Make andesite alloy, a water wheel and Engineer’s Goggles. Hover any Create item in your inventory and hold W to watch how it works.', 'cf:create'],
    ['Create Crafts & Additions', 'createaddition', 'Electricity for Create: turn rotation into power and power back into rotation.', '', 'https://github.com/mrh0/createaddition'],
    ['Create Diesel Generators', 'createdieselgenerators', 'Oil and fuels that drive engines for large builds.'],
    ['Create Big Cannons', 'createbigcannons', 'Build working cannons block by block and fire different kinds of shells.'],
    ['Create Ore Excavation', 'createoreexcavation', 'Drills that pull resources out of underground veins.', '', 'cf:create-ore-excavation'],
    ['Create: Enchantment Industry', 'create-enchantment-industry', 'Automates enchanting and stores experience as a liquid.', '', 'https://github.com/DragonsPlusMinecraft/CreateEnchantmentIndustry'],
    ['Create: Central Kitchen', 'create-central-kitchen', 'Lets Create machines cook food from mods such as Farmer’s Delight.', '', 'https://github.com/DragonsPlusMinecraft/CreateCentralKitchen'],
    ['Create Slice & Dice', 'sliceanddice', 'More ways to automate cutting and kitchen work.'],
    ['Create: Integrated Farming', 'create-integrated-farming', 'More farming automation.', '', 'https://github.com/DragonsPlusMinecraft/CreateIntegratedFarming'],
    ['Create: Copycats+', 'copycats', 'Blocks that take the look of other blocks, for hiding machines and detailed shapes.', '', 'https://github.com/copycats-plus/copycats'],
    ['Create Deco', 'createdeco', 'Industrial decoration blocks.'],
    ['Create: Connected', 'create_connected', 'Extra parts that make machines more compact.', '', 'https://github.com/hlysine/create_connected'],
  ], also: ['Create Encased', 'Create: Interiors', 'Create: Bells & Whistles', 'Create Confectionery', 'Create: Copper and Zinc', 'Create: More Automation', 'Create: Ultimate Factory', 'Create: Synthetic Pressure', 'Create Cobblestone', 'Create Contraption Terminals', 'Create: Stones', 'Create: Renewable Netherite'] },

  { id: 'magic', name: 'Magic', intro: 'Two magic systems, joined together in this pack.', mods: [
    ['Ars Nouveau', 'ars_nouveau', 'Design your own spells from glyphs, enchant gear and keep magical helpers and familiars.', 'Craft the Worn Notebook. It is the mod’s guide book. Then make a Novice Spell Book.', 'cf:ars-nouveau'],
    ['Iron’s Spells ’n Spellbooks', 'irons_spellbooks', 'Ready-made spells in different schools, cast with mana from scrolls and spell books.', 'Look for scrolls in loot chests. Set a spell wheel key first, because none is set (see Controls).', 'cf:irons-spells-n-spellbooks'],
    ['Ars ’n’ Spells', 'ars_n_spells', 'Joins the two magic mods so they can share one mana system.', '', 'https://github.com/otectus/ars-n-spells'],
    ['Create: Wizardry', 'create_wizardry', 'Connects Create with Iron’s Spells.'],
  ], also: ['Ars Additions', 'Ars Creo', 'Ars Polymorphia', 'Cataclysm: Spellbooks', 'Deeper and Darker: Spellbooks', 'Galosphere Spellbooks', 'Wind’s Spellbooks', 'Farmer’s Spell ’n Spellbooks'] },

  { id: 'combat', name: 'Combat and gear', intro: 'Action-style fighting, many weapons and gear to hunt for.', mods: [
    ['Epic Fight', 'epic-fight', 'Replaces fighting with combos, dodging, guarding and weapon skills.', 'Press R to switch between mining mode and combat mode. Dodge with Left Alt and guard with right click.', 'https://epicfight-docs.readthedocs.io'],
    ['Weapons of Miracles', 'WeaponsOfMiracles', 'Powerful Epic Fight weapons that you find in the world.', '', 'cf:weapons-of-miracles-epicfight'],
    ['Simply Swords', 'simplyswords', 'Many new weapon types, including unique weapons with special abilities.', 'Ability keys are not set. Add them under Controls if you find a unique weapon.'],
    ['Simply Bows', 'SimplyBows', 'Special bows with their own arrow effects.'],
    ['Immersive Armors', 'immersive_armors', 'New armor sets with their own looks and bonuses.', '', 'cf:immersive-armors'],
    ['Artifacts', 'artifacts', 'Rare items with special powers. They cannot be crafted, so explore for them.', '', 'cf:artifacts'],
    ['Shield Expansion', 'shieldexp', 'Shield tiers and parrying.'],
    ['Aethersteel', 'Aethersteel', 'Gear that is better than netherite.', '', 'mr:aethersteel'],
    ['Hammers and Excavators', 'onlyhammers', 'Tools that dig a 3 by 3 area.'],
  ], also: ['P1nero’s Epic Fight Bow', 'Elytra Slot'] },

  { id: 'bosses', name: 'Bosses', intro: 'Big fights with rare rewards. Bring friends and good gear.', mods: [
    ['L_Ender’s Cataclysm', 'L_Ender', 'Very hard bosses such as Ignis, the Netherite Monstrosity and the Leviathan, each in its own structure.'],
    ['Mowzie’s Mobs', 'mowziesmobs', 'Bosses and creatures with unique attacks, such as the Frostmaw and the Ferrous Wroughtnaut.'],
    ['Bosses of Mass Destruction', 'BOMD', 'Four bosses: Night Lich, Nether Gauntlet, Void Blossom and Obsidilith.', '', 'cf:bosses-of-mass-destruction-forge'],
  ], also: ['Twilight Endgame'] },

  { id: 'worlds', name: 'Dimensions and biomes', intro: 'New places to travel to, and a very different Overworld.', mods: [
    ['The Aether', 'aether-1.21', 'A sky dimension with floating islands, its own creatures and dungeons.', 'Build a portal frame from glowstone and light it with a water bucket.', 'mr:aether'],
    ['Deep Aether', 'deep_aether', 'Adds more to explore in the Aether.', '', 'mr:deep-aether'],
    ['The Twilight Forest', 'twilightforest', 'A huge forest dimension with bosses you beat in order.', 'Dig a 2 by 2 pool, surround it with flowers and throw a diamond in.', 'cf:the-twilight-forest'],
    ['Deeper and Darker', 'deeperdarker', 'More Deep Dark content: new blocks, gear and hidden secrets.'],
    ['Jaden’s Nether Expansion', 'Jadens', 'Reworks and expands the Nether.'],
    ['Incendium', 'Incendium', 'Nether biomes and structures.', '', 'https://www.stardustlabs.net/'],
    ['Nullscape', 'Nullscape', 'A more dramatic End.', '', 'https://www.stardustlabs.net/'],
    ['Terralith', 'Terralith', 'Many new Overworld biomes.', '', 'https://www.stardustlabs.net/'],
    ['Tectonic', 'tectonic', 'Taller mountains and larger landforms.'],
    ['Galosphere', 'Galosphere-', 'New underground biomes and features.'],
  ], also: ['Mystic’s Biomes', 'Nature’s Spirit', 'Ecologics', 'Serene Shrubbery', 'Aether Villages', 'Twilight Forest: Dungeons and Villages'] },

  { id: 'structures', name: 'Structures and loot', intro: 'Dungeons, villages and castles to raid.', mods: [
    ['Lootr', 'lootr', 'Every player gets their own loot from the same chest, so nobody misses out. Please leave loot chests where they are.', '', 'https://minecraft.curseforge.com/projects/lootr'],
    ['End Remastered', 'endrem', 'Reaching the End takes more exploring: you hunt for special eyes around the world.'],
    ['When Dungeons Arise', 'DungeonsArise-', 'Large dungeons and landmarks, plus ships at sea.'],
    ['YUNG’s Better series', 'YungsBetterDungeons', 'Rebuilt dungeons, mineshafts, strongholds, desert temples, Nether fortresses and caves.', '', 'cf:yungs-better-dungeons-neoforge'],
    ['Dungeons and Taverns', 'dungeons-and-taverns', 'More dungeons and places to stop at.'],
    ['The Lost Castle', 'tlc-', 'An enormous castle.', 'A journeyman cartographer villager can give you a map to it.'],
    ['Better Archeology', 'betterarcheology', 'Artifacts, fossils and new dig sites.'],
  ], also: ['ChoiceTheorem’s Overhauled Village', 'Towns and Towers', 'Underground Bunkers', 'Additional Structures'] },

  { id: 'food', name: 'Food, farming and fishing', intro: 'Cooking, drinks, crops and a lot of fish. Farmland cannot be trampled here.', mods: [
    ['Farmer’s Delight', 'FarmersDelight', 'Cooking with knives, cutting boards, stoves and cooking pots, plus many meals.', 'Craft a knife and a cooking pot.', 'https://github.com/vectorwing/FarmersDelight'],
    ['[Let’s Do] Vinery', 'letsdo-vinery', 'Grow grapes and make wine.', '', 'https://www.lets-do.ch'],
    ['[Let’s Do] Brewery', 'letsdo-brewery', 'Brew beer.', '', 'https://www.lets-do.ch'],
    ['[Let’s Do] Bakery', 'letsdo-bakery', 'Bread, cakes and pastries.', '', 'https://www.lets-do.ch'],
    ['[Let’s Do] Farm & Charm', 'letsdo-farm_and_charm', 'Farm tools, crops and rustic cooking.', '', 'https://www.lets-do.ch'],
    ['Kaleidoscope Cookery', 'kaleidoscopecookery', 'A hands-on kitchen with its own dishes.'],
    ['Kaleidoscope Tavern', 'kaleidoscopetavern', 'Drinks and tavern furnishings.'],
    ['Aquaculture 2', 'Aquaculture-', 'More fish, fishing rods and tackle.', '', 'https://minecraft.curseforge.com/projects/aquaculture'],
    ['Tide', 'tide-neoforge', 'A bigger fishing system with more than 100 new fish.'],
  ], also: ['[Let’s Do] Herbal Brews', '[Let’s Do] Beachparty', '[Let’s Do] Blooming Nature', 'Aether’s Delight', 'Ars Nouveau’s Flavors & Delight', 'Aquaculture Delight', 'Crate Delight', 'Cultural Delights', 'Display Delight', 'Dumpling’s Delight', 'End’s Delight', 'Expanded Delight', 'Festive Delight', 'L_Ender’s Delight', 'Miner’s Delight', 'More Delight', 'Nature’s Delight', 'Twilight Flavors & Delight', 'Ube’s Delight', 'Vegan Delight', 'Kaleidoscope Nether, End and Twilight', 'Lava Fishing Addon'] },

  { id: 'animals', name: 'Animals and pets', intro: 'Wildlife, companions and little helpers.', mods: [
    ['Naturalist', 'naturalist', 'Real-world animals such as bears, deer, snails and elephants.'],
    ['Critters and Companions', 'crittersandcompanions', 'Small creatures, some of which can be your companions.'],
    ['Adorable Hamster Pets', 'adorablehamsterpets', 'Tame hamsters, carry them around and throw them.', 'The throw key is G.'],
    ['Ribbits', 'Ribbits', 'Cute frog folk who live in swamps.', '', 'cf:ribbits'],
    ['Mythical Critters', 'mythicalcritters', 'Tameable mythical creatures.'],
    ['Crop Critters', 'cropcritters', 'Living crop creatures that make farming more exciting.'],
    ['Animal Feeding Trough', 'animal_feeding_trough', 'A trough that feeds your animals for you.'],
  ], also: [] },

  { id: 'building', name: 'Building and decor', intro: 'Blocks and furniture to make your base look good.', mods: [
    ['Macaw’s series', 'mcw-furniture', 'Doors, windows, bridges, fences, lights, paths, trapdoors, furniture and holiday decorations.', '', 'cf:macaws-furniture'],
    ['Supplementaries', 'supplementaries', 'Useful and decorative blocks such as jars, signs, ropes and globes.', '', 'cf:supplementaries'],
    ['Handcrafted', 'handcrafted', 'Detailed furniture.', '', 'mr:handcrafted'],
    ['Another Furniture', 'another_furniture', 'Simple furniture in the vanilla style.'],
    ['Cluttered', 'cluttered', 'Unusual decorations inspired by various media.'],
    ['Yuushya', 'yuushya-', 'City and street decorations.', '', 'https://yuushya.com/townscape/'],
    ['Fairy Lights', 'fairylights', 'Strings of lights to hang between blocks.'],
    ['Chimes', 'Chimes', 'Wind chimes that ring when hung up.', '', 'cf:chimes'],
  ], also: ['[Let’s Do] Furniture', 'Beautify', 'Amendments', 'KleeSlabs', 'Every Compat', 'Night Lights', 'Yuushya Modelling'] },

  { id: 'storage', name: 'Storage', intro: 'Keep your items sorted and carry more.', mods: [
    ['Sophisticated Backpacks', 'sophisticatedbackpacks', 'Backpacks you can upgrade with more space and automatic features.', 'Craft a backpack and press B to open it.', 'cf:sophisticated-backpacks'],
    ['Sophisticated Storage', 'sophisticatedstorage-', 'Upgradable chests, barrels and shulker boxes.', '', 'cf:sophisticated-storage'],
    ['Refined Storage', 'refinedstorage-neoforge', 'A digital storage network you search from one screen. In this pack it needs no power.', 'Start with a Controller, a Disk Drive, a storage disk and a Grid.', 'https://refinedmods.com/refined-storage'],
    ['Tom’s Simple Storage', 'toms_storage', 'A simple terminal that shows the contents of connected chests.', '', 'cf:toms-storage'],
    ['Trash Cans', 'trashcans', 'Blocks that delete unwanted items and fluids.', '', 'cf:trash-cans'],
  ], also: [] },

  { id: 'transport', name: 'Transport', intro: 'Get around by land, sea and air. For trains, see Create.', mods: [
    ['Small Ships', 'smallships', 'Sailing ships and boats with storage and cannons.'],
    ['Immersive Aircraft', 'immersive_aircraft', 'Planes, airships and other flying machines.', '', 'cf:immersive-aircraft'],
    ['Automobility', 'automobility', 'Build and drive cars.'],
    ['AstikorCarts', 'astikorcarts', 'Carts and plows pulled by animals.'],
  ], also: ['Boat Item View'] },

  { id: 'fun', name: 'Fun', intro: 'Hang out, take photos and play music.', mods: [
    ['Simple Voice Chat', 'voicechat', 'Talk to players who are near you.', 'Press V to open the voice menu and set up your microphone. The period key mutes you.', 'https://modrepo.de/minecraft/voicechat/overview'],
    ['Emotecraft', 'emotecraft', 'Dances and gestures.', 'No emote key is set. Add one under Controls.', 'https://kosmx.gitbook.io/emotecraft/'],
    ['Immersive Melodies', 'immersive_melodies', 'Playable instruments.'],
    ['Exposure', 'exposure-', 'A camera with film that you develop into real photographs.', '', 'cf:exposure'],
    ['Analog Audio', 'Analog-Audio', 'Old-style audio media for your base.'],
    ['Dream Displays', 'dreamdisplays', 'In-game screens that play videos. They can lower FPS on weak computers.', '', 'https://github.com/arnodoelinger/dreamdisplays'],
    ['SimpleHats', 'simplehats', 'Lots of hats to collect and wear.', '', 'cf:simplehats'],
    ['Plushie Buddies', 'plushie_buddies', 'Plushies.'],
  ], also: [] },

  { id: 'qol', name: 'Quality of life', intro: 'Small things that make everyday play easier.', mods: [
    ['EMI', 'emi-1', 'Shows every item and how to make it.', 'Open your inventory, hover an item and press R for its recipe or U for what it is used in. Press A to save it as a favorite.'],
    ['Jade', 'Jade-', 'Shows the name of the block or mob you are looking at.', '', 'cf:jade'],
    ['AppleSkin', 'appleskin', 'Shows how much hunger and saturation food gives.', '', 'https://github.com/squeek502/AppleSkin'],
    ['Waystones', 'waystones', 'Stones you activate and then teleport between.', 'Right click a waystone to activate it.', 'https://mods.twelveiterations.com/minecraft/waystones'],
    ['Carry On', 'carryon', 'Pick up and move chests, animals and more.', 'With empty hands, sneak and right click.'],
    ['Right Click Harvest', 'rightclickharvest', 'Right click a grown crop to harvest and replant it.', '', 'https://github.com/JamCoreModding/right-click-harvest'],
    ['Falling Trees', 'fallingtrees', 'Chop the trunk and the whole tree comes down.'],
    ['Comforts', 'comforts', 'Sleeping bags and hammocks.', '', 'https://github.com/illusivesoulworks/comforts'],
    ['Easy Villagers', 'easy-villagers', 'Carry villagers and use them in compact machines.', 'The pick up and trade cycling keys are not set. Add them under Controls.', 'cf:easy-villagers'],
    ['Shoulder Surfing', 'ShoulderSurfing', 'A third-person camera over your shoulder.', 'Press F5 to change view and U to swap shoulders.', 'https://github.com/Exopandora/ShoulderSurfing'],
    ['Just Zoom', 'justzoom', 'Hold C to zoom.', '', 'cf:just-zoom'],
  ], also: ['Mouse Tweaks', 'Inventory Essentials', 'Leaves Be Gone', 'Easy Anvils', 'Easy Magic', 'Polymorph', 'Durability Tooltip', 'ItemPhysic', 'Controlling'] },
];

const key = (k) => `<kbd>${k}</kbd>`;
const table = (head, rows) =>
  `<div class="scroll"><table><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const commands = (rows) => table(['Command', 'What it does'], rows.map(([c, d]) => [`<code>${c}</code>`, d]));

const GUIDES = [
  { id: 'install', name: 'Install and join', html: `
    <p>Follow these steps to install the modpack and join our server.</p>
    <div class="note"><h2>First, check your launcher</h2><ul>
      <li><b>TLauncher:</b> we highly recommend switching to TLegacy. TLauncher forces a “TLSkins” mod that you can’t delete, and it causes problems with our modpack.</li>
      <li><b>Default Minecraft Launcher:</b> switch to Modrinth, CurseForge, Prism or ATLauncher, so you can import the modpack easily.</li>
      <li><b>ATLauncher or Prism:</b> download the CurseForge file to import.</li>
    </ul></div>
    <h2>Step 1: Download the modpack</h2>
    <p><a class="button" href="https://drive.google.com/drive/folders/1CfZxONMWks6m5-2YPLDPPMsUuI82hd3q?usp=sharing">Open the download folder</a></p>
    <h2>Step 2: Install it</h2>
    <h3>Modrinth, CurseForge, ATLauncher or Prism</h3>
    <ol>
      <li>Open your launcher.</li>
      <li>Go to your Instances or Profiles tab and import the file from step 1. On Modrinth you can just double-click the <code>.mrpack</code> file.</li>
      <li>Wait for the installation to finish.</li>
    </ol>
    <h3>TLegacy</h3>
    <ol>
      <li>Open TLegacy.</li>
      <li>Make sure you downloaded the <code>.rar</code> version of the modpack in step 1.</li>
      <li>Wait for the installation to finish.</li>
    </ol>
    <h2>Give the game enough memory</h2>
    <p>In your launcher’s settings, give Minecraft about 4 to 5 GB if your computer has 8 GB, or 6 to 8 GB if it has 16 GB or more.</p>` },

  { id: 'fps', name: 'FPS settings', html: `
    <p>The modpack is already set up for low-end laptops and computers as much as possible. If your game still drops frames, try these in order.</p>
    ${table(['Try this', 'Where'], [
      ['Lower Render Distance to 6', 'Options, then Video Settings'],
      ['Lower Entity Distance to 75%', 'Video Settings'],
      ['Turn Entity Shadows off', 'Video Settings'],
      ['Set Leaves Quality to Fast', 'Video Settings, Quality'],
      ['Set dynamic lights to Fastest or Off', 'Video Settings, LambDynamicLights'],
    ])}
    <h2>On your computer</h2>
    <ul>
      <li>Plug in your laptop and use its high performance mode.</li>
      <li>If you have a graphics card, make sure Java uses it.</li>
      <li>Close browsers and other heavy programs while you play.</li>
      <li>Check the memory advice on <a href="#install">Install and join</a>.</li>
    </ul>` },

  { id: 'controls', name: 'Controls and keybinds', html: `
    <p>The controls are already set up to be beginner friendly. Change any of them in Options, then Controls.</p>
    <h2>Keys to know</h2>
    ${table(['Key', 'What it does'], [
      [key('R'), 'Switch Epic Fight combat mode'],
      [key('Left Alt'), 'Dodge, and free look in third person'],
      [key('G'), 'Lock on to a target, and throw your hamster'],
      [key('V'), 'Voice chat menu, and Ars Nouveau spell selection'],
      [key('.'), 'Mute your microphone'],
      [key('B'), 'Open your backpack'],
      [key('C'), 'Zoom'],
      [key('Middle click'), 'Sort an inventory or chest'],
      [`${key('Hold W')} on a Create item`, 'Watch how it works'],
      [`${key('R')} or ${key('U')} on an item`, 'Show its recipe or uses (inventory open)'],
    ])}
    <p class="note">Some keys do two things. If one gets in your way, change it.</p>
    <h2>Categories worth checking</h2>
    <p>Look through these and set or change keys to suit you. Several of their actions have no key yet.</p>
    <ul class="cols"><li>Aether</li><li>Ars Nouveau</li><li>Adorable Hamster Pets</li><li>Create</li><li>Easy Villagers</li><li>Emotecraft</li><li>Epic Fight camera</li><li>Iron’s Spells ’n Spellbooks</li><li>Simply Swords</li></ul>` },

  { id: 'commands', name: 'Player commands', html: `
    <p>Type these in chat. Words in &lt;angle brackets&gt; are yours to fill in.</p>
    <h2>Getting around</h2>
    ${commands([
      ['/sethome &lt;name&gt;', 'Save a home where you stand (up to 10)'],
      ['/home &lt;name&gt;', 'Go to a home'],
      ['/homes', 'List your homes'],
      ['/delhome &lt;name&gt;', 'Delete a home'],
      ['/spawn', 'Go to spawn'],
      ['/warp &lt;name&gt;', 'Go to a warp. Leave the name out to list them'],
      ['/tpa &lt;player&gt;', 'Ask to teleport to a player'],
      ['/tpahere &lt;player&gt;', 'Ask a player to come to you'],
      ['/tpaccept', 'Accept a request'],
      ['/tpdeny', 'Deny a request'],
      ['/tpacancel', 'Cancel your request'],
    ])}
    <p>Stand still for 3 seconds while teleporting. Moving or taking damage cancels it. There is a 10 second wait between teleports, and requests expire after 60 seconds.</p>
    <h2>Chat</h2>
    ${commands([
      ['/msg &lt;player&gt; &lt;message&gt;', 'Send a private message'],
      ['/r &lt;message&gt;', 'Reply to the last private message'],
      ['/ignore &lt;player&gt;', 'Ignore or stop ignoring a player'],
      ['/clearchat', 'Clear your own chat'],
      ['/list', 'See who is online'],
      ['/rules', 'Read the server rules'],
    ])}
    <p>Put <code>[item]</code>, <code>[inv]</code>, <code>[ec]</code> or <code>[ping]</code> in a message to show your held item, inventory, ender chest or ping.</p>
    <h2>Skipping the night</h2>
    <p>Get into a bed or type <code>/sleep</code> to start a vote. Answer with <code>/sleep yes</code> or <code>/sleep no</code> within 30 seconds. At least half of the players who can vote must take part, and half of the votes must be yes.</p>` },

  { id: 'claims', name: 'Claiming land', html: `
    <p>Claim your base so others can’t break or take your things.</p>
    <ol>
      <li>Hold a golden hoe.</li>
      <li>Right click one corner of your land.</li>
      <li>Right click the opposite corner.</li>
    </ol>
    ${commands([
      ['/flan menu', 'Manage the claim you are standing in, including who you trust'],
      ['/flan help', 'See all claim commands'],
      ['/flan trapped', 'Get out of someone else’s claim if you are stuck'],
    ])}
    <p>Right click a block with a stick to see who owns it.</p>` },

  { id: 'death', name: 'Death and corpses', html: `
    <p>When you die, your items stay in a corpse where you fell.</p>
    <ul>
      <li>Go back and right click the corpse to get your items.</li>
      <li>Only you can open it.</li>
      <li>It does not disappear while it still holds items. After an hour it turns into a skeleton.</li>
      <li>Lava and the void do not destroy it.</li>
      <li>An emptied corpse disappears after 30 seconds.</li>
    </ul>
    <p>Without a bed, you respawn at spawn.</p>` },
];
