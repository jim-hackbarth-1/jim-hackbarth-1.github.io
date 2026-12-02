
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class HeavilyArmored {

    static get name() { return "heavily-armored"; }
    static get title() { return "Heavily Armored"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(HeavilyArmored, HeavilyArmored.#content); }

    static checkPrerequisites(character, features) {
        const mediumArmorProficiency = character.modifiers.some(m => m.target == "armor-proficiency" && m.value == "medium-armor");
        if (mediumArmorProficiency) {
            return { prerequisitesMet: true, text: null };
        }
        return { prerequisitesMet: false, text: "Proficiency with medium armor required" };
    }

    static getSelections(character, classIndex, level) {
        return [];
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        const strength = character.getAbilityScore("strength");
        if (strength < 20) {
            modifiers.push({
                name: `${HeavilyArmored.name}-ability-score-modifier`,
                target: "ability-score:strength",
                value: 1,
                title: HeavilyArmored.title,
            });
        }
        modifiers.push({
            name: `${HeavilyArmored.name}-armor-proficiency-heavy-armor`,
            title: "Armor proficiency",
            value: "heavy-armor",
            target: "armor-proficiency"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = HeavilyArmored.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(HeavilyArmored.name, HeavilyArmored.title, HeavilyArmored.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = HeavilyArmored.name;
            feature.cardSource = `${HeavilyArmored.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have trained to master the use of heavy armor, gaining the following benefits:
            <ul>
                <li>Increase your Strength score by 1, to a maximum of 20.</li>
                <li>You gain proficiency with heavy armor.</li>
            </ul>
        </p>
    `;

}
