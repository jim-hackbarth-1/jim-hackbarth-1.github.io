
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ConjureVolley {

    static get name() { return "conjure-volley"; }
    static get title() { return "Conjure Volley"; }
    static get level() { return 5; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["ranger"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (one piece of ammunition or one thrown weapon)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(ConjureVolley, ConjureVolley.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo(
            { target: "dc", saveAbility: "dexterity", damageDice: "8d8", damageType: "varies", notes: ["Half damage on save"] });
        tempFeatures.push(character.getSpellCard(ConjureVolley, ConjureVolley.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ConjureVolley.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You fire a piece of nonmagical ammunition from a ranged weapon or throw a nonmagical weapon into the air and choose a point within range. Hundreds of duplicates of the ammunition or weapon fall in a volley from above and then disappear. Each creature in a 40-foot-radius, 20-foot-high cylinder centered on that point must make a Dexterity saving throw. A creature takes 8d8 damage on a failed save, or half as much damage on a successful one. The damage type is the same as that of the ammunition or weapon.
        </p>
    `;

}
