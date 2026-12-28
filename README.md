# KAILANO

Original browser-based third-person island adventure. Early prototype 0.3 (Depth Update).

## Run
Use Node 20 or newer. Run npm install, npm run check, then npm start. Open http://localhost:3000.

## Render
Create a Node Web Service from this repository. Build command: npm install. Start command: npm start. Health check path: /health. A single instance supports private room codes; no database is used yet.

## Play
Create a Survival room or Battle chest-rush prototype room. Friends enter the six-character room code. Desktop controls: WASD, mouse, Space, Shift, E to interact, B to build a wall. Escape releases the mouse. Click the game to resume.

## Scope
Survival currently supports shared resource gathering, XP and wall placement. Battle is a timed competitive chest-collection prototype, not the full combat or team mode. No persistent saves, boats, ocean unlocks, advanced crafting, mobile controls, or full collision/physics yet. Rooms reset when empty or the server restarts. The island uses original procedural hills, coastal villages, ruins, palms, rocky outcrops and animated water. Chests are placed in huts, ruins and behind rocks. The character locker supports six outfits, five skin tones, five hair colors, four headwear options and three backpack options, saved locally and shared with room players. Runtime/browser playtesting remains necessary.

Version 0.3 adds layered ridges, flattened village sites, dirt trails, terrain grain, directional lighting, atmospheric distance fog, distant islands, a lookout landmark, named regions and terrain-aware camera shortening. Procedural art remains a prototype; browser testing is still required.

0.4 Tidewater: original waterfront market stalls, lanterns, a harbor beacon, extended dock, decorative sailboats and revised wave/fresnel/fog water shader. Boats are scenery only, not yet playable. Inspired by the broad coastal exploration feel of browser sailing games; no assets copied. Browser visual testing required.

0.5 Homestead: shared resource stockpile, personal fictional tool upgrade tiers, respawning resource nodes, metal ore, grid-snapped foundations/walls/doorways/windows/roofs, ghost previews, wall collision and remote character walk animation. Resource instances, static shadow maps, reduced geometry and quality options target performance. Building currently supports a single story; rooms are temporary. Browser playtest required.

0.6 Workshop: original Raft-inspired recipe categories and ingredient cards, shared plank/rope crafting, personal building hammer, right-click piece selector and left-click placement, decorative furniture, and a redesigned lobby with live character preview. Furniture is decorative (storage chest does not yet store items independently); worlds still reset on server restart. Browser playtest required.

0.7 Wilderness: battle-only huts, no painted trail lines, shared survival resources, food/water/health, purifier and garden production, campfire cooking, pickaxe progression, wildlife encounters, night wolves with limited wall damage, repair kits, cooperative 20-second sleep, two unlockable cave chambers and owner label. Set a private KAILANO_OWNER_CODE environment variable in Render and enter it in the lobby; never commit it. Rooms still temporary. npm install runs syntax and shared-world tests. No real-world hunting mechanics.

0.8 Beyond the Horizon: wooden starter gear, crew collection and camp challenges, cave gold, gold/diamond tool tiers, voyage raft kit and compass, Diamond Atoll, Cloud Citadel and Kailano Paradise with shrine challenges and rare deposits. Region travel is via interactive markers, not free sailing. Building is still restricted to main island. Battle chest loot, cartoon bubble-tag scoring, shield/health/dash rewards, cover, zipline and jump-pad rides. Only active expansion region renders. Syntax and world tests run during installation; multiplayer/browser testing still needed.

0.9 Age of Discovery: timed harvesting, personal 36-stack backpacks, private station deposits, player-owned chest storage and upgrades, seven age-specific crafting tables, new stations, roaming cartoon wildlife, waterfall cave, portable torch light and UI. Buildings can be placed in all active zones. Existing battle interactions remain separate. Ocean travel uses guided raft/boat voyages rather than free steering. Worlds/inventories are temporary. Browser playtest still required.

Sky and Paradise tools, challenge-gated age table kits, and optional synthesized ambient water/wind audio are included. Sound starts only after clicking Sound off to turn it on.

0.10: survival world snapshots every 15 seconds and on leave, private rejoin tokens stored in browser, optional public room list, crew supply chests, six story clues, weather, fishing and backpack upgrades. Render free instances use ephemeral storage; set KAILANO_SAVE_PATH to a mounted persistent disk to retain data across instance replacement. Do not put saves under public/ or commit them.

0.10 client: Continue-world buttons, callsigns and teammate labels, public world discovery, recipe search, story journal, FPS and ping, lightweight rain and fog effects, shared chests. Integration test now covers rejoining with a private token. Free Render disk remains ephemeral.

The journal includes a live schematic island map and crew markers. Fishing has a separate interaction spot from ocean travel. Manual saves are rate-limited. The four quality presets are resolution/shadow settings, not a measured 60 FPS guarantee.

0.11 Foundation: server-owned four-member parties, leader mode selection, readiness, synchronized launch, survival public quick join, stable rejoin credentials, host building permissions and owner-only demolition. Battle remains arcade free-for-all. Stamina is a lightweight sprint resource. No external account or social platform is required.

Client Foundation: tabbed lobby, original illustrated mode briefings, private party invite link and 3D roster, first-session guided objectives, settings persistence, optional adaptive resolution, two camera views, improved avatar details and interpolation, stamina, recipe favorites, item tooltips, half-stack chest transfers, host building restrictions, owner demolition and battle countdown/results. Existing survival progression and arcade free-for-all remain.

0.11 polish: crouch and water traversal speed, stylized held harvesting tool, view-distance culling for non-shadow scenery, guarded pointer lock, three-second direct match countdown. Added DOM contract and process-restart integration checks. Party launches are tested alongside crafting and inventory behavior. Render persistence still depends on storage configuration.

0.12 Guardians: seven age-linked fantasy rune trials with unique guardian designs, three phases, crew scaling, replayable rewards and saved wins. New worlds require guardian seals to progress; older worlds keep their existing progression gates. Inventory slots persist with saved worlds, and the aggregate crafting system automatically reconciles material totals. Guardian trophies are collectible crafting rewards.

Guardians use original low-poly models, animated rune sanctuaries and optional synthesized themes. Rune trials are non-graphic cooperative challenges with different rules and three phases. Keyboard 1–3 selects the rune during a trial; E awakens or collects rewards. No commercial art or music is copied. The slot interface is Minecraft-inspired but uses original symbols and styling.

Three optional minibosses provide side trials and collectible tokens. Storage slot layouts are sent only near the station to keep snapshots smaller. Regression tests cover actual socket inventory split/merge, stale request rejection and private state isolation.

0.12.1 inventory polish: persistent DOM slots, pointer-based drag and drop with cursor stack preview, click/split/place-one, multi-stack quick transfer, double-click stack combining, hover-number hotbar swaps, scroll selection, and backpack sorting that preserves the hotbar. Inventory requests acknowledge authoritative slot state. Tools remain automatically equipped rather than draggable equipment items.

0.13 item gameplay: seven fantasy swords, starter sword, portable building kits, slot-validated consumption and drops, shared pickup, arcade guardian encounters with optional rune puzzles, and fishing on Diamond Atoll. The original hammer construction and Battle remain available.

Explorer atlas: M opens/closes a filterable regional map. B remains building. Food/drink use the selected hotbar stack with left-click; X drops one. Map markers include available resources, structures, guardians, routes, fishing and crew. No opponent tracking in Battle.

0.14 Living World: seven wildlife species, server-driven movement states, coastal water transparency and foam, moving foliage, bamboo and waterfall mist, cached atlas terrain, discovered map cells, zoom/pan, waypoints, locked-region silhouettes, and guardian rune-shift visual indicators. Full underwater exploration, new cave systems and deeper action combat remain future work.

Wildlife regression coverage checks terrain-valid spawning, movement, flee state, temporary absence and migration of older worlds. Distant animals are culled visually beyond 75 units while the server pauses updates beyond 80 units from a player. Decorative vegetation is not a full collision mesh; collision uses known terrain, resource, ruin and structure geometry.

0.15 Expedition: original item icons and matching 3D models, first/third-person equipment visibility, synchronized equipped items, distinct dropped models, wolf/survival damage feedback, detailed seven-age quest journal with tracked waypoints and HUD objective. Guardian energy surges telegraph a magical timed rune response and retain the original progression and reward rules. Existing inventory/placement/consumption mechanics remain.

The quest journal preserves expanded chapters and scroll position as progress updates. Item usage adds a brief held-item gesture. New automated tests cover initial quest progression, recipe station descriptions and the guardian surge warning/response.

0.15.1: TAB opens inventory, I opens crafting. Drag from the backpack or hotbar into the outside area to drop a stack; X drops one, Shift+X drops a stack. Region gates share their requirement checks between server and client. E unlocks ready gates directly.
Runebows are craftable fantasy items with matching held models, icons, rune ammunition and synchronized magical projectiles in guardian encounters. No change to Battle mode.

## Separate creative test build
This branch is not a production release. Set KAILANO_TEST_BUILD=1 to enable the creative test-world button. F2 opens test tools; F4 toggles flight (Space/Ctrl altitude). Temporary test rooms cannot be saved. Island and guardian teleports, time controls, god mode, item grants, ingredient grants and optional progression bypass are limited to sandbox rooms. The regular main branch remains unchanged.

Z is an alternate flight toggle. Opening all areas reveals the atlas and removes recipe progression gates in the test room only. Regression coverage verifies sandbox-only commands, inventory grants, flight, teleporting, and exclusion from persistent saves.

Developer gallery at /showcase.html: a local, non-saving walkthrough of actual item, building, animal and guardian model factories. Includes sample inventory, drops/pickup, consumption, recipe previews, placement previews and real rune-rule trials. This is not a multiplayer server simulation; use Full creative game for real system integration testing.

The gallery also displays the original cave and waterfall geometry, plus samples representing automatically equipped tool upgrades. Sample crafting does not change the real game.

Gallery 2.0 first quality pass: explicit creative preview versus strict local crafting (actual costs, selected station, prerequisite checks; not a server deposit test), equipment stack limits in the gallery, movement collision, searchable exhibit directory, FPS/draw-call diagnostics, retained rewards, complete reset. Real multiplayer and persistence remain in the full creative test game. Production stack policy is unchanged pending save migration.

Gallery building tests call the shared placement validator on an island grid fixture and consume actual materials in strict mode; cave checks use caveRequirements. Sample collection supplies test resources and crew-count fixtures, not real harvesting. Shared art changes distinguish axe/pick/hammer, food/fish/meals and age stations; shared animal animation supports hopping, wing flapping and articulated wolf legs. Gallery behavior buttons are animation demonstrations, not a full AI simulation.

Gallery-only guardian prototypes: forest restoration sequence, cave crystal switches, titan gears, serpent memory path, colossus light mixing, dragon timed gusts, and a combined finale. Minibosses have shorter variants. These are interactive local puzzles, not yet integrated into multiplayer arenas or live boss progression. Original rune encounters remain available for comparison.

Gallery regression tests cover stack policy, transfer rejection, crafting costs/stations, collision, distinct guardian puzzles, building prerequisites, and cave locks. Browser rendering and multiplayer integration have not been validated for the new gallery features. The gallery is a development-only local test fixture, and main remains unchanged.
