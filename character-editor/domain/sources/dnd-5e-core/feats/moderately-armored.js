
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class ModeratelyArmored {

    static get name() { return "moderately-armored"; }
    static get title() { return "Moderately Armored"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(ModeratelyArmored, ModeratelyArmored.#content); }

    static checkPrerequisites(character, features) {
        const lightArmorProficiency = character.modifiers.some(m => m.target == "armor-proficiency" && m.value == "light-armor");
        if (lightArmorProficiency) {
            return { prerequisitesMet: true, text: null };
        }
        return { prerequisitesMet: false, text: "Proficiency with light armor required" };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${ModeratelyArmored.name}-ability-score-increase`, "Ability", 1));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${ModeratelyArmored.name}-ability-score-increase`) {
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
        const values = character.selections.find(s => s.name == `${ModeratelyArmored.name}-ability-score-increase`)?.values ?? [];
        if (values.length > 0) {
            abilityScore = values[0];
        }
        if (abilityScore) {
            modifiers.push(
                {
                    name: `${ModeratelyArmored.name}-ability-score-modifier`,
                    target: `ability-score:${abilityScore.value}`,
                    value: 1,
                    title: ModeratelyArmored.title,
                });
        }
        modifiers.push({
            name: `${ModeratelyArmored.name}-armor-proficiency-medium-armor`,
            title: "Armor proficiency",
            value: "medium-armor",
            target: "armor-proficiency"
        });
        modifiers.push({
            name: `${ModeratelyArmored.name}-armor-proficiency-shield`,
            title: "Armor proficiency",
            value: "shield",
            target: "armor-proficiency"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = ModeratelyArmored.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(ModeratelyArmored.name, ModeratelyArmored.title, ModeratelyArmored.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = ModeratelyArmored.name;
            feature.cardSource = `${ModeratelyArmored.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have trained to master the use of medium armor and shields, gaining the following benefits:
            <ul>
                <li>Increase your Strength or Dexterity score by 1, to a maximum of 20.</li>
                <li>You gain proficiency with medium armor and shields.</li>
            </ul>
        </p>
    `;

}
