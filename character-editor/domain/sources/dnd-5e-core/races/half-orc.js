
export class HalfOrc {

    static get name() {
        return "half-orc";
    }

    static get title() {
        return "Half Orc";
    }

    static get htmlPath() {
        return "dnd-5e-core/races/half-orc.html";
    }

    static get speed() {
        return 30;
    }

    static get size() {
        return "medium";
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
            name: `${HalfOrc.name}-ability-score-modifier-strength`,
            title: `${HalfOrc.title} ability score modifier`,
            value: 2,
            target: "ability-score:strength"
        });
        modifiers.push({
            name: `${HalfOrc.name}-ability-score-modifier-constitution`,
            title: `${HalfOrc.title} ability score modifier`,
            value: 1,
            target: "ability-score:constitution"
        });
        modifiers.push({
            name: `${HalfOrc.name}-skill-proficiency-intimidation`,
            title: "Skill proficiency",
            value: "intimidation",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${HalfOrc.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${HalfOrc.name}-languages-orc`,
            title: "Language",
            value: { value: "orc", text: "Orc" },
            target: "language"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "race";
                modifier.sourcePropertyValue = HalfOrc.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {

        const tempFeatures = [];

        // Darkvision
        const darkVisionHtml = `
            <p>
                Thanks to your orc blood, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can’t discern color in darkness, only shades of gray.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${HalfOrc.name}-darkvision`, "Darkvision", darkVisionHtml));

        // Relentless Endurance
        const relentlessEnduranceHtml = `
            <p>
                When you are reduced to 0 hit points but not killed outright, you can drop to 1 hit point instead. You can’t use this feature again until you finish a long rest.
            </p>
        `;
        const relentlessEndurance = character.getFeatureCard(`${HalfOrc.name}-relentless-endurance`, "Relentless Endurance", relentlessEnduranceHtml);
        relentlessEndurance.useInfo = { reset: "long-rest", uses: 1 };
        tempFeatures.push(relentlessEndurance);

        // Savage Attacks
        const savageAttacksHtml = `
            <p>
                When you score a critical hit with a melee weapon attack, you can roll one of the weapon’s damage dice one additional time and add it to the extra damage of the critical hit.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${HalfOrc.name}-savage-attacks`, "Savage Attacks", savageAttacksHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "race";
            feature.sourcePropertyValue = HalfOrc.name;
            feature.cardSource = HalfOrc.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
