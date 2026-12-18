
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class MirageArcane {

    static get name() { return "mirage-arcane"; }
    static get title() { return "Mirage Arcane"; }
    static get level() { return 7; }
    static get school() { return "illusion"; }
    static get isRitual() { return false; }
    static get classes() { return ["bard", "druid", "wizard"]; }
    static get castingTime() { return "10 minutes"; }
    static get range() { return "Sight"; }
    static get components() { return "V, S"; }
    static get duration() { return "10 days"; }
    static get html() { return DnD5ESource.getSpellHtml(MirageArcane, MirageArcane.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(MirageArcane, MirageArcane.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = MirageArcane.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You make terrain in an area up to 1 mile square look, sound, smell, and even feel like some other sort of terrain. The terrain’s general shape remains the same, however. Open fields or a road could be made to resemble a swamp, hill, crevasse, or some other difficult or impassable terrain. A pond can be made to seem like a grassy meadow, a precipice like a gentle slope, or a rock-strewn gully like a wide and smooth road.
        </p>
        <p>
            Similarly, you can alter the appearance of structures, or add them where none are present. The spell doesn’t disguise, conceal, or add creatures.
        </p>
        <p>
            The illusion includes audible, visual, tactile, and olfactory elements, so it can turn clear ground into difficult terrain (or vice versa) or otherwise impede movement through the area. Any piece of the illusory terrain (such as a rock or stick) that is removed from the spell’s area disappears immediately.
        </p>
        <p>
            Creatures with truesight can see through the illusion to the terrain’s true form; however, all other elements of the illusion remain, so while the creature is aware of the illusion’s presence, the creature can still physically interact with the illusion.
        </p>
    `;

}
