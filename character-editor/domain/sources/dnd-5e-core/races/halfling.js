
export class Halfling {

    static get name() {
        return "halfling";
    }

    static get title() {
        return "Halfling";
    }

    static get htmlPath() {
        return "dnd-5e-core/races/halfling.html";
    }

    static get speed() {
        return 25;
    }

    static get size() {
        return "small";
    }

    static get hasFeat() {
        return false;
    }

    static getSelections(character) {
        return [];
    }

    static getSelectionOptions(character, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${Halfling.name}-ability-score-modifier-dexterity`,
            title: `${Halfling.title} ability score modifier`,
            value: 2,
            target: "ability-score:dexterity"
        });
        modifiers.push({
            name: `${Halfling.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${Halfling.name}-languages-halfling`,
            title: "Language",
            value: { value: "halfling", text: "Halfling" },
            target: "language"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "race";
                modifier.sourcePropertyValue = Halfling.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Lucky
        const luckyHtml = `
            <p>
                When you roll a 1 on the d20 for an attack roll, ability check, or saving throw, you can reroll the die and must use the new roll.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Halfling.name}-lucky`, "Lucky", luckyHtml));

        // Brave
        const braveHtml = `
            <p>
                You have advantage on saving throws against being frightened.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Halfling.name}-brave`, "Brave", braveHtml));

        // Halfling Nimbleness
        const halflingNimblenessHtml = `
            <p>
                You can move through the space of any creature that is of a size larger than yours.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Halfling.name}-halfling-nimbleness`, "Halfling Nimbleness", halflingNimblenessHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "race";
            feature.sourcePropertyValue = Halfling.name;
            feature.cardSource = Halfling.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
