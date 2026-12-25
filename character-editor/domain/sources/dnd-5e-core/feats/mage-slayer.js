
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class MageSlayer {

    static get name() { return "mage-slayer"; }
    static get title() { return "Mage Slayer"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(MageSlayer, MageSlayer.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, sourcePropertyName) {
        return [];
    }

    static getSelectionOptions(character, sourcePropertyName, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, sourcePropertyName, targetFilters) {

    }

    static applyFeatures(features, character, sourcePropertyName) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(MageSlayer.name, MageSlayer.title, MageSlayer.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = MageSlayer.name;
            feature.cardSource = `${MageSlayer.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You have practiced techniques in melee combat against spellcasters, gaining the following benefits.
            <ul>
                <li>When a creature within 5 feet of you casts a spell, you can use your reaction to make a melee weapon attack against that creature.</li>
                <li>When you damage a creature that is concentrating on a spell, that creature has disadvantage on the saving throw it makes to maintain its concentration.</li>
                <li>You have advantage on saving throws against spells cast by creatures within 5 feet of you.</li>
            </ul>
        </p>
    `;

}
