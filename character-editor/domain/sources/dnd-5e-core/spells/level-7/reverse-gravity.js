
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ReverseGravity {

    static get name() { return "reverse-gravity"; }
    static get title() { return "Reverse Gravity"; }
    static get level() { return 7; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid", "sorcerer", "wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "100 feet"; }
    static get components() { return "V, S, M (a lodestone and iron filings)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(ReverseGravity, ReverseGravity.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "dexterity" });
        tempFeatures.push(character.getSpellCard(ReverseGravity, ReverseGravity.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ReverseGravity.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            This spell reverses gravity in a 50-foot-radius, 100-foot high cylinder centered on a point within range. All creatures and objects that aren’t somehow anchored to the ground in the area fall upward and reach the top of the area when you cast this spell. A creature can make a Dexterity saving throw to grab onto a fixed object it can reach, thus avoiding the fall.
        </p>
        <p>
            If some solid object (such as a ceiling) is encountered in this fall, falling objects and creatures strike it just as they would during a normal downward fall. If an object or creature reaches the top of the area without striking anything, it remains there, oscillating slightly, for the duration.
        </p>
        <p>
            At the end of the duration, affected objects and creatures fall back down.
        </p>
    `;

}
