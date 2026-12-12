
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class SwiftQuiver {

    static get name() { return "swift-quiver"; }
    static get title() { return "Swift Quiver"; }
    static get level() { return 5; }
    static get school() { return "transmutation"; }
    static get isRitual() { return false; }
    static get classes() { return ["ranger"]; }
    static get castingTime() { return "1 bonus action"; }
    static get range() { return "Touch"; }
    static get components() { return "V, S, M (a quiver containing at least one piece of ammunition)"; }
    static get duration() { return "Concentration, up to 1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(SwiftQuiver, SwiftQuiver.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(SwiftQuiver, SwiftQuiver.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = SwiftQuiver.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You transmute your quiver so it produces an endless supply of nonmagical ammunition, which seems to leap into your hand when you reach for it.
        </p>
        <p>
            On each of your turns until the spell ends, you can use a bonus action to make two attacks with a weapon that uses ammunition from the quiver. Each time you make such a ranged attack, your quiver magically replaces the piece of ammunition you used with a similar piece of nonmagical ammunition. Any pieces of ammunition created by this spell disintegrate when the spell ends. If the quiver leaves your possession, the spell ends.
        </p>
    `;

}
