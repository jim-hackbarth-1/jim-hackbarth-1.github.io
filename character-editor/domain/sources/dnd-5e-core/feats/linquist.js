/*
You have studied languages and codes, gaining the following benefits:

Increase your Intelligence score by 1, to a maximum of 20.
You learn three languages of your choice.
You can ably create written ciphers. Others can't decipher a code you create unless you teach them, they succeed on an Intelligence check (DC equal to your Intelligence score + your proficiency bonus), or they use magic to decipher it.
*/

import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Linguist {

    static get name() { return "linguist"; }
    static get title() { return "Linguist"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Linguist, Linguist.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${Linguist.name}-languages`, "Languages", 3, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${Linguist.name}-languages`) {
            const languages = [...sources.find(s => s.name == "languages").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                languages, selectedValues, selectedElsewhere, "Languages (choose 3) ...", true);
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${Linguist.name}-ability-score-modifier`,
            target: "ability-score:intelligence",
            value: 1,
            title: Linguist.title,
        });
        const languages = character.selections.find(s => s.name == `${Linguist.name}-languages`)?.values ?? [];
        for (const language of languages) {
            if (language?.value) {
                modifiers.push({
                    name: `${Linguist.name}-language-${language.value}`,
                    title: "Language",
                    value: language,
                    target: "language"
                });
            }
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = Linguist.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(Linguist.name, Linguist.title, Linguist.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = Linguist.name;
            feature.cardSource = `${Linguist.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            You have studied languages and codes, gaining the following benefits:
            <ul>
                <li>Increase your Intelligence score by 1, to a maximum of 20.</li>
                <li>You learn three languages of your choice.</li>
                <li>You can ably create written ciphers. Others can't decipher a code you create unless you teach them, they succeed on an Intelligence check (DC equal to your Intelligence score + your proficiency bonus), or they use magic to decipher it.</li>
            </ul>
        </p>
    `;

}
