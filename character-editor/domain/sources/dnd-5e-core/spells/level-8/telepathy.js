
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Telepathy {

    static get name() { return "telepathy"; }
    static get title() { return "Telepathy"; }
    static get level() { return 8; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["wizard"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "Unlimited"; }
    static get components() { return "V, S, M (a pair of linked silver rings)"; }
    static get duration() { return "24 hours"; }
    static get html() { return DnD5ESource.getSpellHtml(Telepathy, Telepathy.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Telepathy, Telepathy.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Telepathy.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You create a telepathic link between yourself and a willing creature with which you are familiar. The creature can be anywhere on the same plane of existence as you. The spell ends if you or the target are no longer on the same plane.
        </p>
        <p>
            Until the spell ends, you and the target can instantaneously share words, images, sounds, and other sensory messages with one another through the link, and the target recognizes you as the creature it is communicating with. The spell enables a creature with an Intelligence score of at least 1 to understand the meaning of your words and take in the scope of any sensory messages you send to it.
        </p>
    `;

}
