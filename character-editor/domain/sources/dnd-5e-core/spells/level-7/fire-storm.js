
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class FireStorm {

    static get name() { return "fire-storm"; }
    static get title() { return "Fire Storm"; }
    static get level() { return 7; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "druid", "sorcerer"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "150 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(FireStorm, FireStorm.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "dexterity", damageDice: "7d10", damageType: "fire", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(FireStorm, FireStorm.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = FireStorm.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A storm made up of sheets of roaring flame appears in a location you choose within range. The area of the storm consists of up to ten 10-foot cubes, which you can arrange as you wish. Each cube must have at least one face adjacent to the face of another cube. Each creature in the area must make Dexterity saving throw. It takes 7d10 fire damage on a failed save, or half as much damage on a successful one.
        </p>
        <p>
            The fire damages objects in the area and ignites flammable objects that aren’t being worn or carried. If you choose, plant life in the area is unaffected by this spell.
        </p>
    `;

}
