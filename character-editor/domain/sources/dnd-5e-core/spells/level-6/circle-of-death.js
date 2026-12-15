
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class CircleOfDeath {

    static get name() { return "circle-of-death"; }
    static get title() { return "Circle of Death"; }
    static get level() { return 6; }
    static get school() { return "necromancy"; }
    static get isRitual() { return false; }
    static get classes() { return ["sorcerer", "warlock", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S, M (the powder of a crushed black pearl worth at least 500 gp)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(CircleOfDeath, CircleOfDeath.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "constitution", damageDice: "8d6", damageType: "necrotic", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(CircleOfDeath, CircleOfDeath.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = CircleOfDeath.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A sphere of negative energy ripples out in a 60-foot-radius sphere from a point within range. Each creature in that area must make a Constitution saving throw. A target takes 8d6 necrotic damage on a failed save, or half as much damage on a successful one.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 7th level or higher, the damage increases by 2d6 for each slot level above 6th.
        </p>
    `;

}
