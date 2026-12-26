
export class GnomeForest {

    static get name() {
        return "gnome-forest";
    }

    static get title() {
        return "Forest Gnome";
    }

    static get htmlPath() {
        return "dnd-5e-core/sub-races/gnome-forest.html";
    }

    static get race() {
        return "gnome";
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
            name: `${GnomeForest.name}-ability-score-modifier-dexterity`,
            title: `${GnomeForest.title} ability score modifier`,
            value: 1,
            target: "ability-score:dexterity"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = GnomeForest.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Natural Illusionist
        const naturalIllusionistHtml = `
            <p>
                You know the Minor Illusion cantrip. Intelligence is your spellcasting modifier for it.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${GnomeForest.name}-natural-illusionist`, "Natural Illusionist", naturalIllusionistHtml));

        // Speak with Small Beasts
        const speakWithSmallBeastsHtml = `
            <p>
                Through sound and gestures, you may communicate simple ideas with Small or smaller beasts.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${GnomeForest.name}-speak-with-small-beasts`, "Speak with Small Beasts", speakWithSmallBeastsHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "subRace";
            feature.sourcePropertyValue = GnomeForest.name;
            feature.cardSource = GnomeForest.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {
        spells.push("minor-illusion");
    }

}
