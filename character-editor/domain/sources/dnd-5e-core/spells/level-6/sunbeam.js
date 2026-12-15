
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Sunbeam {

    static get name() { return "sunbeam"; }
    static get title() { return "Sunbeam"; }
    static get level() { return 6; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid", "sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Self (60-foot line)"; }
    static get components() { return "V, S, M (a magnifying glass)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(Sunbeam, Sunbeam.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({
            target: "dc", saveAbility: "constitution", damageDice: "6d8", damageType: "radiant", notes: ["Half damage on save"]
        });
        tempFeatures.push(character.getSpellCard(Sunbeam, Sunbeam.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Sunbeam.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            A beam of brilliant light flashes out from your hand in a 5-foot-wide, 60-foot-line. Each creature in the line must make a Constitution saving throw. On a failed save, a creature takes 6d8 radiant damage and is blinded until your next turn. On a successful save, it takes half as much damage and isn’t blinded by this spell. Undead and oozes have disadvantage on this saving throw.
        </p>
        <p>
            You can create a new line of radiance as your action on any turn until the spell ends.
        </p>
        <p>
            For the duration, a mote of brilliant radiance shines in your hand. It sheds bright light in a 30-foot radius and dim light for an additional 30 feet. The light is sunlight.
        </p>
    `;

}
