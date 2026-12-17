import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const entry = "Iced Matcha Latte (grams): 4 g ceremonial matcha, sifted; 40 g water at 75C; 150 g cold whole milk; 10 g honey or sugar syrup; 80 g ice. 1) Whisk matcha with the 75C water in a W motion 20 seconds until glossy with fine foam - never boiling water, it turns bitter and dull. 2) Fill a glass with ice, pour in milk and sweetener, stir once. 3) Pour the matcha slowly over the back of a spoon so it layers on top. Tip: whisk at double strength (4 g in 40 g water) - milk and melting ice dilute it to exactly cafe strength instead of watery green milk.";
writeFileSync(out + "/entry.txt", entry + "\n");
