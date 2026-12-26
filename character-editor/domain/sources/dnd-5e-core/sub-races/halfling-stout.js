
export class HalflingStout {

    static get name() {
        return "halfling-stout";
    }

    static get title() {
        return "Stout Halfling";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-races/halfling-stout.html";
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
            name: `${HalflingStout.name}-ability-score-modifier-constitution`,
            title: `${HalflingStout.title} ability score modifier`,
            value: 1,
            target: "ability-score:constitution"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = HalflingStout.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {

    }

    static applySpells(spells, character) {

    }

}
