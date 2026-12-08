
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class LightlyArmored {

    static get name() { return "lightly-armored"; }
    static get title() { return "Lightly Armored"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(LightlyArmored, LightlyArmored.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${LightlyArmored.name}-ability-score-increase`, "Ability", 1));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${LightlyArmored.name}-ability-score-increase`) {
            const abilities = [
                { name: "strength", title: "Strength" },
                { name: "dexterity", title: "Dexterity" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Ability (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        let abilityScore = null;
        const values = character.selections.find(s => s.name == `${LightlyArmored.name}-ability-score-increase`)?.values ?? [];
        if (values.length > 0) {
            abilityScore = values[0];
        }
        if (abilityScore) {
            modifiers.push(
                {
                    name: `${LightlyArmored.name}-ability-score-modifier`,
                    target: `ability-score:${abilityScore.value}`,
                    value: 1,
                    title: LightlyArmored.title,
                });
        }
        modifiers.push({
            name: `${LightlyArmored.name}-armor-proficiency-light-armor`,
            title: "Armor proficiency",
            value: "light-armor",
            target: "armor-proficiency"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = LightlyArmored.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(LightlyArmored.name, LightlyArmored.title, LightlyArmored.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = LightlyArmored.name;
            feature.cardSource = `${LightlyArmored.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have trained to master the use of light armor, gaining the following benefits.
            <ul>
                <li>Increase your Strength or Dexterity score by 1, to a maximum of 20.</li>
                <li>You gain proficiency with light armor.</li>
            </ul>
        </p>
    `;

}
