
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Sharpshooter {

    static get name() { return "sharpshooter"; }
    static get title() { return "Sharpshooter"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Sharpshooter, Sharpshooter.#content); }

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
        tempFeatures.push(character.getFeatureCard(Sharpshooter.name, Sharpshooter.title, Sharpshooter.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = Sharpshooter.name;
            feature.cardSource = `${Sharpshooter.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You have mastered ranged weapons and can make shots that others find impossible. You gain the following benefits:
            <ul>
                <li>Attacking at long range doesn't impose disadvantage on your ranged weapon attack rolls.</li>
                <li>Your ranged weapon attacks ignore half and three-quarters cover.</li>
                <li>Before you make an attack with a ranged weapon that you are proficient with, you can choose to take a -5 penalty to the attack roll. If that attack hits, you add +10 to the attack's damage.</li>
            </ul>
        </p>
    `;

}
