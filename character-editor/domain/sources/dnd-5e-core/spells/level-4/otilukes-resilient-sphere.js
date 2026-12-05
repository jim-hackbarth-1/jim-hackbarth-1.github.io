
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class OtilukesResilientSphere {

    static get name() { return "otilukes-resilient-sphere"; }
    static get title() { return "Otiluke's Resilient Sphere"; }
    static get level() { return 4; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (a hemispherical piece of clear crystal and a matching hemispherical piece of gum arabic)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(OtilukesResilientSphere, OtilukesResilientSphere.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "dexterity" });
        tempFeatures.push(character.getSpellCard(OtilukesResilientSphere, OtilukesResilientSphere.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = OtilukesResilientSphere.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A sphere of shimmering force encloses a creature or object of Large size or smaller within range. An unwilling creature must make a Dexterity saving throw. On a failed save, the creature is enclosed for the duration.
        </p>
        <p>
            Nothing – not physical objects, energy, or other spell effects – can pass through the barrier, in or out, though a creature in the sphere can breathe there. The sphere is immune to all damage, and a creature or object inside can’t be damaged by attacks or effects originating from outside, nor can a creature inside the sphere damage anything outside it.
        </p>
        <p>
            The sphere is weightless and just large enough to contain the creature or object inside. An enclosed creature can use its action to push against the sphere’s walls and thus roll the sphere at up to half the creature’s speed. Similarly, the globe can be picked up and moved by other creatures.
        </p>
        <p>
            A Disintegrate spell targeting the globe destroys it without harming anything inside it.
        </p>
    `;

}
