
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Forbiddance {

    static get name() { return "forbiddance"; }
    static get title() { return "Forbiddance"; }
    static get level() { return 6; }
    static get school() { return "abjuration"; }
    static get isRitual() { return true; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "10 minutes"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a sprinkling of holy water, rare incense, and powdered ruby worth at least 1,000 gp)"; }
    static get duration() { return "1 day"; }
    static get html() { return DnD5ESource.getSpellHtml(Forbiddance, Forbiddance.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Forbiddance, Forbiddance.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Forbiddance.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a ward against magical travel that protects up to 40,000 square feet of floor space to a height of 30 feet above the floor. For the duration, creatures can’t teleport into the area or use portals, such as those created by the gate spell, to enter the area. The spell proofs the area against planar travel, and therefore prevents creatures from accessing the area by way of the Astral Plane, Ethereal Plane, Feywild, Shadowfell, or the plane shift spell.
        </p>
        <p>
            In addition, the spell damages types of creatures that you choose when you cast it. Choose one or more of the following: celestials, elementals, fey, fiends, and undead. When a chosen creature enters the spell’s area for the first time on a turn or starts its turn there, the creature takes 5d10 radiant or necrotic damage (your choice when you cast this spell).
        </p>
        <p>
            When you cast this spell, you can designate a password. A creature that speaks the password as it enters the area takes no damage from the spell.
        </p>
        <p>
            This spell’s area can’t overlap with the area of another forbiddance spell. If you cast forbiddance every day for 30 days in the same location, the spell lasts until it is dispelled, and the material components are consumed on the last casting.
        </p>
    `;

}
