
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Durable {

    static get name() { return "durable"; }
    static get title() { return "Durable"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Durable, Durable.#content); }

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
        const modifiers = [];
        modifiers.push(
        {
            name: `${Durable.name}-constitution-modifier`,
            target: `ability-score:constitution`,
            value: 1,
            title: `${Durable.title} ability score modifier`,
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = sourcePropertyName;
                modifier.sourcePropertyValue = Durable.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, sourcePropertyName) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(Durable.name, Durable.title, Durable.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = Durable.name;
            feature.cardSource = `${Durable.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            Hardy and resilient, you gain the following benefits:
            <ul>
                <li>Increase your Constitution score by 1, to a maximum of 20.</li>
                <li>When you roll a Hit Die to regain hit points, the minimum number of hit points you regain from the roll equals twice your Constitution modifier (minimum of 2).</li>
            </ul>
        </p>
    `;

}
