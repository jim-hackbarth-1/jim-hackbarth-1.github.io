
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Resilient {

    static get name() { return "resilient"; }
    static get title() { return "Resilient"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Resilient, Resilient.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(character.selections, `${Resilient.name}-ability-score-increase`, "Ability", 1));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${Resilient.name}-ability-score-increase`) {
            const abilities = [
                { name: "strength", title: "Strength" },
                { name: "intelligence", title: "Intelligence" },
                { name: "wisdom", title: "Wisdom" },
                { name: "dexterity", title: "Dexterity" },
                { name: "constitution", title: "Constitution" },
                { name: "charisma", title: "Charisma" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Ability (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        let abilityScore = null;
        const values = character.selections.find(s => s.name == `${Resilient.name}-ability-score-increase`)?.values ?? [];
        if (values.length > 0) {
            abilityScore = values[0];
        }
        if (abilityScore) {
            modifiers.push({
                name: `${Resilient.name}-ability-score-modifier`,
                target: `ability-score:${abilityScore.value}`,
                value: 1,
                title: Resilient.title,
            });
            modifiers.push({
                name: `${Resilient.name}-saving-throw-proficiency-${abilityScore.value}`,
                title: "Saving throw proficiency",
                value: `${abilityScore.value}`,
                target: "saving-throw-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = Resilient.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(Resilient.name, Resilient.title, Resilient.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = Resilient.name;
            feature.cardSource = `${Resilient.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            Choose one ability score. You gain the following benefits:
            <ul>
                <li>Increase the chosen ability score by 1, to a maximum of 20.</li>
                <li>You gain proficiency in saving throws using the chosen ability.</li>
            </ul>
        </p>
    `;

}
