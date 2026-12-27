
import { DnD5ESource } from "../../dnd-5e-core-source.js";

export class DivineWord {

    static get name() { return "divine-word"; }
    static get title() { return "Divine Word"; }
    static get level() { return 7; }
    static get school() { return "evocation"; }
    static get isRitual() { return false; }
    static get classes() { return ["cleric"]; }
    static get castingTime() { return "1 bonus action"; }
    static get range() { return "30 feet"; }
    static get components() { return "V"; }
    static get duration() { return "Instantaneous"; }
    static get html() { return DnD5ESource.getSpellHtml(DivineWord, DivineWord.#content); }

    static applyFeatures(features, character, characterSpellClasses) {
        const tempFeatures = [];
        const attackInfo = character.getAttackInfo({ target: "dc", saveAbility: "charisma" });
        tempFeatures.push(character.getSpellCard(DivineWord, DivineWord.#content, characterSpellClasses, attackInfo));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "spell";
            feature.sourcePropertyValue = DivineWord.name
            features.push(feature);
        }
    }

    static #content = `
        <p>
            You utter a divine word, imbued with the power that shaped the world at the dawn of creation. Choose any number of creatures you can see within range. Each creature that can hear you must make a Charisma saving throw. On a failed save, a creature suffers an effect based on its current hit points:
            <ul>
                <li>50 hit points or fewer: deafened for 1 minute</li>
                <li>40 hit points or fewer: deafened and blinded for 10 minutes</li>
                <li>30 hit points or fewer: blinded, deafened, and stunned for 1 hour</li>
                <li>20 hit points or fewer: killed instantly</li>
                <li>Regardless of its current hit points, a celestial, an elemental, a fey, or a fiend that fails its save is forced back to its plane of origin (if it isn’t there already) and can’t return to your current plane for 24 hours by any means short of a wish spell.</li>
            </ul>
        </p>
    `;

}
