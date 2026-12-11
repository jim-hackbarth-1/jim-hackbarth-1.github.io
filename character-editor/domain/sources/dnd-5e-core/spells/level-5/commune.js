
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class Commune {

    static get name() { return "commune"; }
    static get title() { return "Commune"; }
    static get level() { return 5; }
    static get school() { return "divination"; }
    static get isRitual() { return true; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "1 minute"; }
    static get range() { return "Self"; }
    static get components() { return "V, S, M (incense and a vial of holy or unholy water)"; }
    static get duration() { return "1 minute"; }
    static get html() { return DnD5ESource.getSpellHtml(Commune, Commune.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(Commune, Commune.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = Commune.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You contact your deity or a divine proxy and ask up to three questions that can be answered with a yes or no. You must ask your questions before the spell ends. You receive a correct answer for each question.
        </p>
        <p>
            Divine beings aren’t necessarily omniscient, so you might receive “unclear” as an answer if a question pertains to information that lies beyond the deity’s knowledge. In a case where a one-word answer could be misleading or contrary to the deity’s interests, the DM might offer a short phrase as an answer instead.
        </p>
        <p>
            If you cast the spell two or more times before finishing your next long rest, there is a cumulative 25 percent chance for each casting after the first that you get no answer. The DM makes this roll in secret.
        </p>
    `;

}
