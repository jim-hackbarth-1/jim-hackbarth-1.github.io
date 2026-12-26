
export class HalflingLightfoot {

    static get name() {
        return "halfling-lightfoot";
    }

    static get title() {
        return "Lightfoot Halfling";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-races/halfling-lightfoot.html";
    }

    static get race() {
        return "halfling";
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
            name: `${HalflingLightfoot.name}-ability-score-modifier-charisma`,
            title: `${HalflingLightfoot.title} ability score modifier`,
            value: 1,
            target: "ability-score:charisma"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = HalflingLightfoot.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {

    }

    static applySpells(spells, character) {

    }

}
