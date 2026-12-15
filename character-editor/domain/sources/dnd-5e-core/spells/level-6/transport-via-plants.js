
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class TransportViaPlants {

    static get name() { return "transport-via-plants"; }
    static get title() { return "Transport via Plants"; }
    static get level() { return 6; }
    static get school() { return "conjuration"; }
    static get isRitual() { return false; }
    static get classes() { return ["druid"]; }
    static get castingTime() { return "1 action"; }
    static get range() { return "10 feet"; }
    static get components() { return "V, S"; }
    static get duration() { return "1 round"; }
    static get html() { return DnD5ESource.getSpellHtml(TransportViaPlants, TransportViaPlants.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        tempFeatures.push(character.getSpellCard(TransportViaPlants, TransportViaPlants.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = TransportViaPlants.name;
            features.push(feature);
        }
    }

    static #content = `
        <p>
            This spell creates a magical link between a Large or larger inanimate plant within range and another plant, at any distance, on the same plane of existence. You must have seen or touched the destination plant at least once before. For the duration, any creature can step into the target plant and exit from the destination plant by using 5 feet of movement.
        </p>
    `;

}
