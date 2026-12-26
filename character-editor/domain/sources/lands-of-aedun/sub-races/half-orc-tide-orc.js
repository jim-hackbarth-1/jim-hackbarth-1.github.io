
export class HalfOrcTideOrc {

    static get name() {
        return "half-orc-tide-orc";
    }

    static get title() {
        return "Tide Orc";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-races/half-orc-tide-orc.html";
    }

    static get race() {
        return "half-orc";
    }

    static getSelections(character) {
        return [];
    }

    static getSelectionOptions(character, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        character.removeModifier("half-orc-ability-score-modifier-constitution");
        modifiers.push({
            name: `${HalfOrcTideOrc.name}-ability-score-modifier-dexterity`,
            title: `${HalfOrcTideOrc.title} ability score modifier`,
            value: 1,
            target: "ability-score:dexterity"
        });
        modifiers.push({
            name: `${HalfOrcTideOrc.name}-skill-bonus-acrobatics`,
            title: "Skill modifier",
            value: 5,
            target: "skill:acrobatics"
        });
        modifiers.push({
            name: `${HalfOrcTideOrc.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${HalfOrcTideOrc.name}-languages-sea-bash`,
            title: "Language",
            value: { value: "sea-bash", text: "Sea Bash" },
            target: "language"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = HalfOrcTideOrc.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {

        const halfOrcSavageAttacksIndex = features.findIndex(f => f.name == "half-orc-savage-attacks");
        if (halfOrcSavageAttacksIndex > -1 && halfOrcSavageAttacksIndex < features.length) {
            features.splice(halfOrcSavageAttacksIndex, 1);
        }

        const tempFeatures = [];

        // Dirty fighter
        const level = Number(character.level);
        let damageDice = "2d6";
        if (level >= 6) {
            damageDice = "3d6";
        }
        if (level >= 11) {
            damageDice = "4d6";
        }
        if (level >= 16) {
            damageDice = "5d6";
        }
        const dirtyFighterHtml = `
            <p>
                After a successful melee attack, the target makes an opposed Dexterity check.  On a failed check, the target takes an additional ${damageDice} weapon damage, half that on a successful check. This trait can be used once per encounter.
            </p>
        `;
        const dirtyFighter = character.getFeatureCard(`${HalfOrcTideOrc.name}-dirtyFighter`, "Dirty fighter", dirtyFighterHtml);
        dirtyFighter.useInfo = { reset: "encounter", uses: 1 };
        tempFeatures.push(dirtyFighter);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "subRace";
            feature.sourcePropertyValue = HalfOrcTideOrc.name;
            feature.cardSource = HalfOrcTideOrc.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
