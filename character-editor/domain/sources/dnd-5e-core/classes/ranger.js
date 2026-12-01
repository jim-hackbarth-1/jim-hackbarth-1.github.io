
export class Ranger {

    static get name() {
        return "ranger";
    }

    static get title() {
        return "Ranger";
    }

    static get htmlPath() {
        return "dnd-5e-core/classes/ranger.html";
    }

    static get hitDieSize() {
        return 10;
    }

    static get startingEquipment() {
        return `
            
        `;
    }

    static get startingGold() {
        return "5d4 x 10 gp";
    }

    static getMulticlassEligibility(character) {
        const dexterity = Number(character.getAbilityScore("dexterity"));
        const wisdom = Number(character.getAbilityScore("wisdom"));
        if (dexterity >= 13 && wisdom >= 13) {
            return {
                isEligible: true,
                ineligibilityReason: null
            };
        }
        return {
            isEligible: false,
            ineligibilityReason: "Dexterity and Wisdom >= 13 required"
        };
    }

    static get subClassTitle() {
        return "Ranger Archetyp";
    }

    static get subClassLevel() {
        return 3;
    }

    static get abilityScoreImprovementLevels() {
        return [4, 8, 12, 16, 19];
    }

    static getSelections(character, classIndex) {
        return [];
    }

    static getSelectionOptions(character, classIndex, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, classIndex, targetFilters) {

    }

    static applyFeatures(features, character, classIndex) {

    }

    static applySpells(spells, character, classIndex) {

    }

    static getSpellCastingInfo(character, allSpells) {
        return null;
    }

}
