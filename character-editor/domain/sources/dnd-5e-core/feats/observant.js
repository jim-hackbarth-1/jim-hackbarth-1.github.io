
import { DnD5ESource } from "../dnd-5e-core-source.js"

export class Observant {

    static get name() { return "observant"; }
    static get title() { return "Observant"; }
    static get canBeTakenMultipleTimes() { return false; }
    static get html() { return DnD5ESource.getFeatHtml(Observant, Observant.#content); }

    static checkPrerequisites(character, features) {
        return { prerequisitesMet: true, text: null };
    }

    static getSelections(character, classIndex, level) {
        const selections = [];
        selections.push(character.getSelection(character.selections, `${Observant.name}-ability-score-increase`, "Ability", 1));
        return selections;
    }

    static getSelectionOptions(character, classIndex, level, selectionName, sources) {
        let options = [];
        if (selectionName == `${Observant.name}-ability-score-increase`) {
            const abilities = [
                { name: "intelligence", title: "Intelligence" },
                { name: "wisdom", title: "Wisdom" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Ability (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, classIndex, level, targetFilters) {
        const modifiers = [];
        let abilityScore = null;
        const values = character.selections.find(s => s.name == `${Observant.name}-ability-score-increase`)?.values ?? [];
        if (values.length > 0) {
            abilityScore = values[0];
        }
        if (abilityScore) {
            modifiers.push(
                {
                    name: `${Observant.name}-ability-score-modifier`,
                    target: `ability-score:${abilityScore.value}`,
                    value: 1,
                    title: Observant.title,
                });
        }
        if (abilityScore?.value == "intelligence") {
            modifiers.push({
                name: `${Observant.name}-skill-bonus-investigation`,
                title: "Skill modifier",
                value: 5,
                target: "skill:investigation"
            });
        }
        if (abilityScore?.value == "wisdom") {
            modifiers.push({
                name: `${Observant.name}-skill-bonus-perception`,
                title: "Skill modifier",
                value: 5,
                target: "skill:perception"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
                modifier.sourcePropertyValue = Observant.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character, classIndex, level) {
        const tempFeatures = [];
        tempFeatures.push(character.getFeatureCard(Observant.name, Observant.title, Observant.#content));
        for (const feature of tempFeatures) {
            feature.sourcePropertyName = `class-${classIndex}-level-${level}-feat`;
            feature.sourcePropertyValue = Observant.name;
            feature.cardSource = `${Observant.title} (Feat)`;
            features.push(feature);
        }
    }

    static applySpells(spells, character, classIndex, level) {

    }

    static #content = `
        <p>
            Quick to notice details of your environment, you gain the following benefits:
            <ul>
                <li>Increase your Intelligence or Wisdom score by 1, to a maximum of 20.</li>
                <li>If you can see a creature's mouth while it is speaking a language you understand, you can interpret what it's saying by reading its lips.</li>
                <li>You have a +5 bonus to your passive Wisdom (Perception) and passive Intelligence (Investigation) scores.</li>
            </ul>
        </p>
    `;

}
