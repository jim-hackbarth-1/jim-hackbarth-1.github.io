
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Mobile {

    static get name() { return "mobile"; }
    static get title() { return "Mobile"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Mobile, Mobile.#content); }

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
        modifiers.push({
            name: `${Mobile.name}-speed-modifier`,
            title: "Speed modifier",
            value: 10,
            target: "speed"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = sourcePropertyName;
                modifier.sourcePropertyValue = Mobile.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, sourcePropertyName) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(Mobile.name, Mobile.title, Mobile.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = sourcePropertyName;
            feature.sourcePropertyValue = Mobile.name;
            feature.cardSource = `${Mobile.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, sourcePropertyName) {

    }

    static #content = `
        <p>
            You are exceptionally speedy and agile. You gain the following benefits:
            <ul>
                <li>Your speed increases by 10 feet.</li>
                <li>When you use the Dash action, difficult terrain doesn't cost you extra movement on that turn.</li>
                <li>When you make a melee attack against a creature, you don't provoke opportunity attacks from that creature for the rest of the turn, whether you hit or not.</li>
            </ul>
        </p>
    `;
}
