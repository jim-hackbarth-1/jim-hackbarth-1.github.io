
export class HalfElfWayfarer {

    static get name() {
        return "half-elf-wayfarer";
    }

    static get title() {
        return "Wayfarer Half Elf";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-races/half-elf-wayfarer.html";
    }

    static get race() {
        return "half-elf";
    }

    static getSelections(character) {
        const selections = [];
        const abilityScoreSelection = character.getSelection(
            character.selections, `${HalfElfWayfarer.name}-ability-score-increase`, "Wayfarer ability score increase", 2);
        abilityScoreSelection.alertMessage = "(Replaces Half-elf ability score increase)";
        selections.push(abilityScoreSelection);
        const languageSelection = character.getSelection(
            character.selections, `${HalfElfWayfarer.name}-language`, "Wayfarer language", 1, [{ name: "languages" }]);
        languageSelection.alertMessage = "(Replaces Half-elf ability score increase)";
        selections.push(languageSelection);
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${HalfElfWayfarer.name}-ability-score-increase`) {
            const abilities = [
                { name: "strength", title: "Strength" },
                { name: "intelligence", title: "Intelligence" },
                { name: "dexterity", title: "Dexterity" },
                { name: "constitution", title: "Constitution" },
                { name: "charisma", title: "Charisma" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Wayfarer ability score increase (choose 2) ...");
        }
        if (selectionName == `${HalfElfWayfarer.name}-language`) {
            const languages = [...sources.find(s => s.name == "languages").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                languages, selectedValues, selectedElsewhere, "Wayfarer language (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const halfElfAbilityScoreModifiers = character.modifiers.filter(m => m.name.startsWith("half-elf-ability-score-modifier"));
        for (const modifier of halfElfAbilityScoreModifiers) {
            character.removeModifier(modifier.name);
        }
        const halfElfLanguageModifiers = character.modifiers.filter(m => m.name.startsWith("half-elf-languages"));
        for (const modifier of halfElfLanguageModifiers) {
            character.removeModifier(modifier.name);
        }
        const modifiers = [];
        modifiers.push({
            name: `${HalfElfWayfarer.name}-ability-score-modifier-wisdom`,
            title: `${HalfElfWayfarer.title} ability score modifier`,
            value: 2,
            target: `ability-score:wisdom`
        });

        const abilities = character.selections.find(s => s.name == `${HalfElfWayfarer.name}-ability-score-increase`)?.values ?? [];
        for (const ability of abilities) {
            if (ability.value) {
                modifiers.push({
                    name: `${HalfElfWayfarer.name}-ability-score-modifier-${ability.value}`,
                    title: `${HalfElfWayfarer.title} ability score modifier`,
                    value: 1,
                    target: `ability-score:${ability.value}`
                });
            }
        }

        modifiers.push({
            name: `${HalfElfWayfarer.name}-skill-bonus-insight`,
            title: "Skill modifier",
            value: 5,
            target: `skill:insight`
        });
        modifiers.push({
            name: `${HalfElfWayfarer.name}-skill-bonus-survival`,
            title: "Skill modifier",
            value: 5,
            target: `skill:survival`
        });
        modifiers.push({
            name: `${HalfElfWayfarer.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${HalfElfWayfarer.name}-languages-sylvan`,
            title: "Language",
            value: { value: "sylvan", text: "Sylvan" },
            target: "language"
        });

        let language = null;
        const languages = character.selections.find(s => s.name == `${HalfElfWayfarer.name}-language`)?.values ?? [];
        if (languages.length > 0) {
            language = languages[0];
        }
        if (language?.value) {
            modifiers.push({
                name: `${HalfElfWayfarer.name}-languages-${language.value}`,
                title: "Language",
                value: language,
                target: "language"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = HalfElfWayfarer.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Wayfarer guise
        const wayfarerGuiseHtml = `
            <p>
                Once per long rest, you can take an action to cast a minor illusion on yourself to appear fully human.  The guise requires concentration and lasts one hour.
            </p>
        `;
        const wayfarerGuise = character.getFeatureCard(`${HalfElfWayfarer.name}-wayfarer-guise`, "Wayfarer guise", wayfarerGuiseHtml);
        wayfarerGuise.useInfo = { reset: "short-rest", uses: 1 };
        tempFeatures.push(wayfarerGuise);

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "subRace";
            feature.sourcePropertyValue = HalfElfWayfarer.name;
            feature.cardSource = HalfElfWayfarer.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {
        spells.push("minor-illusion");
    }

}
