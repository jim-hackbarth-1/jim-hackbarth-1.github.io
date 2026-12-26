
export class Gnome {

    static get name() {
        return "gnome";
    }

    static get title() {
        return "Gnome";
    }

    static get htmlPath() {
        return "dnd-5e-core/races/gnome.html";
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
            name: `${Gnome.name}-ability-score-modifier-intelligence`,
            title: `${Gnome.title} ability score modifier`,
            value: 2,
            target: "ability-score:intelligence"
        });
        modifiers.push({
            name: `${Gnome.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${Gnome.name}-languages-gnomish`,
            title: "Language",
            value: { value: "gnomish", text: "Gnomish" },
            target: "language"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "race";
                modifier.sourcePropertyValue = Gnome.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Darkvision
        const darkVisionHtml = `
            <p>
                Accustomed to life underground, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can’t discern color in darkness, only shades of gray.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Gnome.name}-darkvision`, "Darkvision", darkVisionHtml));

        // Gnome Cunning
        const gnomeCunningHtml = `
            <p>
                You have advantage on all Intelligence, Wisdom, and Charisma saving throws against magic.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Gnome.name}-gnome-cunning`, "Gnome Cunning", gnomeCunningHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "race";
            feature.sourcePropertyValue = Gnome.name;
            feature.cardSource = Gnome.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }
}
