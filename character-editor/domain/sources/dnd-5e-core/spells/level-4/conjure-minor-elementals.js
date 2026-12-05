
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ConjureMinorElementals {

    static get name() { return "conjure-minor-elementals"; }
    static get title() { return "Conjure Minor Elementals"; }
    static get level() { return 4; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid", "wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "90 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Concentration, up to 1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(ConjureMinorElementals, ConjureMinorElementals.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(ConjureMinorElementals, ConjureMinorElementals.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ConjureMinorElementals.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You summon elementals that appear in unoccupied spaces that you can see within range. You choose one the following options for what appears:
            <ul>
                <li>One elemental of challenge rating 2 or lower</li>
                <li>Two elementals of challenge rating 1 or lower</li>
                <li>Four elementals of challenge rating 1/2 or lower</li>
                <li>Eight elementals of challenge rating 1/4 or lower</li>
            </ul>
        </p>
        <p>
            An elemental summoned by this spell disappears when it drops to 0 hit points or when the spell ends.
        </p>
        <p>
            The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don’t issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions. The DM has the creatures’ statistics.
        </p>
        <p>
            At Higher Levels. When you cast this spell using certain higher-level spell slots, you choose one of the summoning options above, and more creatures appear: twice as many with a 6th-level slot and three times as many with an 8th-level slot.
        </p>
    `;

}
