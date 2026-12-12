
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class ContactOtherPlane {

    static get name() { return "contact-other-plane"; }
    static get title() { return "Contact other Plane"; }
    static get level() { return 5; }
    static get school() { return "divination"; }
    static get isRitual() { return true; }
    static get classes() { return ["warlock", "wizard"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Self"; }
    static get components() { return "V"; }
    static get duration() { return "1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(ContactOtherPlane, ContactOtherPlane.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(ContactOtherPlane, ContactOtherPlane.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = ContactOtherPlane.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You mentally contact a demigod, the spirit of a long-dead sage, or some other mysterious entity from another plane. Contacting this extraplanar intelligence can strain or even break your mind. When you cast this spell, make a DC 15 Intelligence saving throw. On a failure, you take 6d6 psychic damage and are insane until you finish a long rest. While insane, you can’t take actions, can’t understand what other creatures say, can’t read, and speak only in gibberish. A Greater Restoration spell cast on you ends this effect.
        </p>
        <p>
            On a successful save, you can ask the entity up to five questions. You must ask your questions before the spell ends. The DM answers each question with one word, such as "yes," "no," "maybe," "never," "irrelevant," or "unclear" (if the entity doesn’t know the answer to the question). If a one-word answer would be misleading, the DM might instead offer a short phrase as an answer.
        </p>
    `;

}
