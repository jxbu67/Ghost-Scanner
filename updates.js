// The page reads its updates from this file. Add one entry at the top of UPDATES. Newest first.
const UPDATES = [
  { date: "2027-01-01", title: "Cheats that hide their game calls", items: [
    "Cheats that hide how they call the game are now High instead of Review."] },
  { date: "2027-01-01", title: "Results go to staff only", items: [
    "The results are shown only to staff on the staff page. Players are told this before they agree.",
    "The button to save a copy of the report is gone from the player's program."] },
  { date: "2027-01-01", title: "More auto clickers and auto totems", items: [
    "Auto clickers that use the game's own attack function are found, and so are auto totems that look for the totem's effect instead of its name.",
    "This is the same scanner as in the newest Ghost Analyzer."] },
  { date: "2027-01-01", title: "Hidden Java agents", items: [
    "Mods that build and start their own Java agent are marked Review."] },
  { date: "2027-01-01", title: "Water bucket saves", items: [
    "Mods that place a water bucket for you when you fall are now High."] },
  { date: "2027-01-01", title: "Hidden controls in cut-up cheats", items: [
    "Cheats that were cut into small pieces are now also found when they hide how they control the game."] },
  { date: "2027-01-01", title: "Cut-up cheats and NeoForge", items: [
    "Cheats whose code was cut into separate small pieces are read together again.",
    "NeoForge mods that act on every game tick are recognized better."] },
  { date: "2027-01-01", title: "Ore search, player pointers and auto clickers", items: [
    "Mods that search for ores around you or point to other players are marked Review.",
    "Mods that click a mouse key at a speed that can be set are now High."] },
  { date: "2027-01-01", title: "Several mods at once", items: [
    "Ghost Scan now reads several mod files at the same time.",
    "Mods that play for you in many ways are High.",
    "Mods that hide your mods from servers, keep items in closed menus, stop hits that would miss, or hold back network messages are marked Review."] },
  { date: "2027-01-01", title: "No slowdown and menu walking", items: [
    "Mods that stop the game from slowing you down are marked Review.",
    "Finds more mods that let you walk while a menu is open or place blocks by themselves."] },
  { date: "2027-01-01", title: "Fall savers, dodging and fake clicks", items: [
    "Mods that break your fall, move you out of danger, let you walk while a menu is open or send made-up mouse clicks are marked Review."] },
  { date: "2027-01-01", title: "Invisible-block X-ray", items: [
    "Mods that can make whole blocks invisible are marked Review, because that can work like X-ray."] },
  { date: "2027-01-01", title: "Aim assist, printers and macros", items: [
    "Mods that lock your aim onto an entity are now High.",
    "Block printers, bridging helpers, elytra bouncing, and spell or click macros are marked Review."] },
  { date: "2027-01-01", title: "Walking bots, combat code and hidden timers", items: [
    "Mods that walk and turn by themselves are marked Review.",
    "Mods that rewrite the game's combat code or change hidden game timers are marked Review.",
    "Fewer false flags on normal mods."] },
  { date: "2027-01-01", title: "Cheat feature lists, scaffold and snap tap", items: [
    "A mod whose code lists several features that only cheats have is now High.",
    "Mods that place blocks by themselves are marked Review.",
    "Ghost Scan knows the names of snap tap and null movement tools."] },
  { date: "2027-01-01", title: "Damaged files and cut-up cheats", items: [
    "Mod files that are damaged on purpose, but still load in Java, are now read in full.",
    "Cheats that are cut into many tiny classes are put together again before they are judged.",
    "This is the same scanner as in the newest Ghost Analyzer."] },
  { date: "2027-01-01", title: "Newest scanner, fewer false flags", items: [
    "Mods that press keys, sneak or jump at block edges, mark blocks through walls, break blocks faster or step up whole blocks are marked Review.",
    "A file that only mentions cheat names and contains no code is no longer flagged."] },
  { date: "2026-12-31", title: "Two more minutes of watching", items: [
    "If Minecraft is open, the scan watches it for two more minutes, for click patterns and new files.",
    "The report shows how each part of the scan went and the Java options Minecraft was started with."] },
  { date: "2026-12-31", title: "First version", items: [
    "Runs the full Ghost Analyzer scan once, after the player enters a pin and agrees.",
    "Sends one report to the staff member who made the pin.",
    "Reads game memory, Java options, Windows' records of started programs, browser download lists and deleted files."] }
];
