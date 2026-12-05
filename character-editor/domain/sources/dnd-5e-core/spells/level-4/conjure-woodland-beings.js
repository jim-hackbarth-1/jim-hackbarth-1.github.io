
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ConjureWoodlandBeings {

    static get name() { return "conjure-woodland-beings"; }
    static get title() { return "Conjure Woodland Beings"; }
    static get level() { return 4; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid", "ranger"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "60 feet"; }
    static get components() { return "V, S, M (one holly berry per creature summoned)"; }
    static get duration() { return "Concentration, up to 1 hour"; }
    static get html() { return DnD5ESource.getSpellHtml(ConjureWoodlandBeings, ConjureWoodlandBeings.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(ConjureWoodlandBeings, ConjureWoodlandBeings.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ConjureWoodlandBeings.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You summon fey creatures that appear in unoccupied spaces that you can see within range. Choose one of the following options for what appears:
            <ul>
                <li>One fey creature of challenge rating 2 or lower</li>
                <li>Two fey creatures of challenge rating 1 or lower</li>
                <li>Four fey creatures of challenge rating 1/2 or lower</li>
                <li>Eight fey creatures of challenge rating 1/4 or lower</li>
            </ul>
        </p>
        <p>
            A summoned creature disappears when it drops to 0 hit points or when the spell ends.
        </p>
        <p>
            The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which have their own turns. They obey any verbal commands that you issue to them (no action required by you). If you don’t issue any commands to them, they defend themselves from hostile creatures, but otherwise take no actions. The DM has the creatures’ statistics.
        </p>
        <p>
            At Higher Levels. When you cast this spell using certain higher-level spell slots, you choose one of the summoning options above, and more creatures appear: twice as many with a 6th-level slot, and three times as many with an 8th-level slot.
        </p>
    `;

}
