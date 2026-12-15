
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class OtilukesFreezingSphere {

    static get name() { return "otilukes-freezing-sphere"; }
    static get title() { return "Otiluke's Freezing Sphere"; }
    static get level() { return 6; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "300 feet"; }
    static get components() { return "V, S, M (a small crystal sphere)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(OtilukesFreezingSphere, OtilukesFreezingSphere.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "constitution", damageDice: "10d6", damageType: "cold", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(OtilukesFreezingSphere, OtilukesFreezingSphere.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = OtilukesFreezingSphere.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A frigid globe of cold energy streaks from your fingertips to a point of your choice within range, where it explodes in a 60-foot-radius sphere. Each creature within the area must make a Constitution saving throw. On a failed save, a creature takes 10d6 cold damage. On a successful save, it takes half as much damage.
        </p>
        <p>
            If the globe strikes a body of water or a liquid that is principally water (not including water-based creatures), it freezes the liquid to a depth of 6 inches over an area 30 feet square. This ice lasts for 1 minute. Creatures that were swimming on the surface of frozen water are trapped in the ice. A trapped creature can use an action to make a Strength check against your spell save DC to break free.
        </p>
        <p>
            You can refrain from firing the globe after completing the spell, if you wish. A small globe about the size of a sling stone, cool to the touch, appears in your hand. At any time, you or a creature you give the globe to can throw the globe (to a range of 40 feet) or hurl it with a sling (to the sling’s normal range). It shatters on impact, with the same effect as the normal casting of the spell. You can also set the globe down without shattering it. After 1 minute, if the globe hasn’t already shattered, it explodes.
        </p>
        <p>
            At Higher Levels. When you cast this spell using a spell slot of 7th level or higher, the damage increases by 1d6 for each slot level above 6th.
        </p>
    `;

}
