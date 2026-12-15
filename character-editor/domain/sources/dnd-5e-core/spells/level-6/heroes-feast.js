
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class HeroesFeast {

    static get name() { return "heroes-feast"; }
    static get title() { return "Heroe's Feast"; }
    static get level() { return 6; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric", "druid"]; }
    static get castingTime() { return "10 minutes"; }
    static get range() { return "30 feet"; }
    static get components() { return "V, S, M (a gem-encrusted bowl worth at least 1,000 gp, which the spell consumes)"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(HeroesFeast, HeroesFeast.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(HeroesFeast, HeroesFeast.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = HeroesFeast.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You bring forth a great feast, including magnificent food and drink. The feast takes 1 hour to consume and disappears at the end of that time, and the beneficial effects don’t set in until this hour is over. Up to twelve creatures can partake of the feast.
        </p>
        <p>
            A creature that partakes of the feast gains several benefits. The creature is cured of all diseases and poison, becomes immune to poison and being frightened, and makes all Wisdom saving throws with advantage. Its hit point maximum also increases by 2d10, and it gains the same number of hit points. These benefits last for 24 hours.
        </p>
    `;

}
