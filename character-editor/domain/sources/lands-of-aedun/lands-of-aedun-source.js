
// sub-races
import { DragonbornSeaDrakken } from "./sub-races/dragonborn-sea-drakken.js";
import { DwarfFrost } from "./sub-races/dwarf-frost.js";
import { ElfDawn } from "./sub-races/elf-dawn.js";
import { GnomeShadow } from "./sub-races/gnome-shadow.js";
import { HalfElfWayfarer } from "./sub-races/half-elf-wayfarer.js";
import { HalfOrcTideOrc } from "./sub-races/half-orc-tide-orc.js";
import { HalflingBriar } from "./sub-races/halfling-briar.js";
import { TieflingNightHaunt } from "./sub-races/tiefling-night-haunt.js";

// sub-classes
import { BarbarianPathOfTheBeast } from "./sub-classes/barbarian-path-of-the-beast.js";
import { BardCollegeOfSecrets } from "./sub-classes/bard-college-of-secrets.js";
import { ClericShadowDomain } from "./sub-classes/cleric-shadow-domain.js";
import { DruidCircleOfFire } from "./sub-classes/druid-circle-of-fire.js";
import { FighterWarder } from "./sub-classes/fighter-warder.js";
import { MonkWayOfTheTempest } from "./sub-classes/monk-way-of-the-tempest.js";
import { PaladinOathOfEnlightenment } from "./sub-classes/paladin-oath-of-enlightenment.js";
import { RangerPartisan } from "./sub-classes/ranger-partisan.js";
import { RogueConfidenceArtist } from "./sub-classes/rogue-confidence-artist.js";
import { SorcererChanneler } from "./sub-classes/sorcerer-channeler.js";
import { WarlockTheAncestors } from "./sub-classes/warlock-the-ancestors.js";
import { WizardSchoolOfPatterning } from "./sub-classes/wizard-school-of-patterning.js";

// equipment

// spell-foc-magical
import { MagicSpellFocus } from "./equipment/spell-foci-magical/magic-spell-focus.js";

export class LandsOfAedunSource {

    static get name() {
        return "lands-of-aedun";
    }

    static get title() {
        return "Lands of Aedun Campaign Setting"
    }

    static getRaces() {
        return [];
    }

    static #subRaces = [
        DragonbornSeaDrakken,
        DwarfFrost,
        ElfDawn,
        GnomeShadow,
        HalfElfWayfarer,
        HalfOrcTideOrc,
        HalflingBriar,
        TieflingNightHaunt
    ];
    static getSubRaces() {
        return LandsOfAedunSource.#subRaces;
    }

    static getClasses() {
        return [];
    }

    static #subClasses = [
        BarbarianPathOfTheBeast,
        BardCollegeOfSecrets,
        ClericShadowDomain,
        DruidCircleOfFire,
        FighterWarder,
        MonkWayOfTheTempest,
        PaladinOathOfEnlightenment,
        RangerPartisan,
        RogueConfidenceArtist,
        SorcererChanneler,
        WarlockTheAncestors,
        WizardSchoolOfPatterning
    ];
    static getSubClasses() {
        return LandsOfAedunSource.#subClasses;
    }

    static getFeats() {
        return [];
    }

    static getBackgrounds() {
        return [];
    }

    static #equipment = [
        // spell-foc-magical
        MagicSpellFocus
        
    ];
    static getEquipment() {
        return LandsOfAedunSource.#equipment;
    }

    static #languages = [
        { name: "incanta", title: "Incanta", html: LandsOfAedunSource.getLanguageHtml("Incanta", "<p>The Incanta or High Elvish dialect is the most commonly spoken language within the Elderwood.  There are many Incanta speakers in the Guarded Forest and a few of the dwarves of the High Watch mountains are known to speak Incanta.  Incanta is very rarely spoken outside of these regions.</p>")},
        { name: "wullah", title: "Wullah", html: LandsOfAedunSource.getLanguageHtml("Wullah", "<p>Wullah is the common language of the Ambersea tribes.  The Dawn Elves are the original speakers, but it is the primary language of the human tribes of this region as well.  Most tribes will have a few speakers able to converse in Aedunaic (common), but other languages are uncommon in this region.</p>") },
        { name: "drow", title: "Drow", html: LandsOfAedunSource.getLanguageHtml("Drow", "<p>The drow of the White Waste speak their own unique dialect.  Amongst those groups of drow that have dealings with outsiders, many speak a second language (Aedunaic [common], Ruic, or Gaizhan are most common).</p>") },
        { name: "ruic", title: "Ruic", html: LandsOfAedunSource.getLanguageHtml("Ruic", "<p>Ruic is the language of the dwarves.  It is the primary language spoken by those who live in the High Watch mountains and is commonly spoken in the Guarded Forest, the Elderwood, and by the halflings of Greenvale.  Ruic is also spoken by the dwarves of Iceland, but with a marked accent.  Frost dwarves of Iceland, unused to travel outside of their home country have difficulty understanding and making themselves understood by the hill dwarves and mountain dwarves from other parts of Aedun.</p>") },
        { name: "gaizhan", title: "Gaizhan", html: LandsOfAedunSource.getLanguageHtml("Gaizhan", "<p>Gaizhan is the language of the tieflings in Haven.  It is an ancient language, spoken today by the noble houses and upper classes of Haven, their servants and retainers, and by the military and merchant classes that deal with the noble houses.  It is also the most common language in the city of Zhendohar.  Most of the commoners of Haven speak at least a little Gaizhan as well as Aedunaic.</p>") },
        { name: "daymu", title: "Daymu", html: LandsOfAedunSource.getLanguageHtml("Daymu", "<p>Daymu is the most commonly spoken language in the city of Haven.  It is the primary language of the working classes and the poor and most of the elite know at least a smattering of Daymu (though they may be loath to admit to speaking the language).  Daymu is also the most common language amongst the farmers and fisherfolk living in the Sea of Reeds.</p>") },
        { name: "sea-bash", title: "Sea Bash", html: LandsOfAedunSource.getLanguageHtml("Sea Bash", "<p>Sea Bash is a cant spoken by the tide orcs of Cormar.  It appears to be a language derived from an older language spoken by the first generation of tide orcs but has since evolved as its own language and includes some words or phrases from Ruic, Aedunaic, Daymu, and even Draconic.</p>") },
        { name: "shadow-talk", title: "Shadow Talk", html: LandsOfAedunSource.getLanguageHtml("Shadow Talk", "<p>Shadow Talk is the secret signing language created by the Shadow Gnomes of Durany.  Very few non-gnomes are able to sign with this language.</p>") }
    ];
    static getLanguages() {
        return LandsOfAedunSource.#languages;
    }

    static #spells = [

    ];
    static getSpells() {
        return LandsOfAedunSource.#spells;
    }

    static getSpellHtml(spell, content) {
        let spellProperties = `Level ${spell.level} ${spell.school}`;
        if (spell.level == 0) {
            spellProperties = `${spell.school} cantrip`;
        }
        return `
            <div class="lands-of-aedun-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/lands-of-aedun/lands-of-aedun.css">
                <h3>${spell.title}</h3>
                <div class="spell-properties">${spellProperties}</div>
                <div><b>Casting Time: </b>${spell.castingTime}</div>
                <div><b>Range: </b>${spell.range}</div>
                <div><b>Components: </b>${spell.components}</div>
                <div><b>Duration: </b>${spell.duration}</div>
                <div class="content spell-content">
                    ${content}
                </div>
            </div>
        `;
    }

    static getEquipmentHtml(equipment, content) {
        return `
            <div class="lands-of-aedun-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/lands-of-aedun/lands-of-aedun.css">
                <h3>${equipment.title}}</h3>
                <hr/>
                <p class="content equipment-content">
                    ${content}
                </p>
            </div>
         `;
    }

    static getFeatHtml(feat, content) {
        return `
            <div class="lands-of-aedun-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/lands-of-aedun/lands-of-aedun.css">
                <h3>${feat.title}</h3>
                <hr/>
                <div class="content">
                    ${content}
                </div>
            </div>
        `;
    }

    static getLanguageHtml(title, content) {
        return `
            <div class="lands-of-aedun-content">
                <link rel="stylesheet" type="text/css" href="./domain/sources/lands-of-aedun/lands-of-aedun.css">
                <h3>${title}</h3>
                <hr/>
                <div class="content">
                    ${content}
                </div>
            </div>
        `;
    }

}
