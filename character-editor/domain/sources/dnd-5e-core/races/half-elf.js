
export class HalfElf {

    static get name() {
        return "half-elf";
    }

    static get title() {
        return "Half Elf";
    }

    static get htmlPath() {
        return "dnd-5e-core/races/half-elf.html";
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
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${HalfElf.name}-ability-score-increase`, "Half-elf ability score increase", 2));
        selections.push(character.getSelection(
            character.selections, `${HalfElf.name}-skills`, "Half-elf skill proficiencies", 2, [{ name: "skills" }]));
        selections.push(character.getSelection(
            character.selections, `${HalfElf.name}-language`, "Half-elf language", 1, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${HalfElf.name}-ability-score-increase`) {
            const abilities = [
                { name: "strength", title: "Strength" },
                { name: "intelligence", title: "Intelligence" },
                { name: "wisdom", title: "Wisdom" },
                { name: "dexterity", title: "Dexterity" },
                { name: "constitution", title: "Constitution" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Half-elf ability score increase (choose 2) ...");
        }
        if (selectionName == `${HalfElf.name}-skills`) {
            let skills = [...sources.find(s => s.name == "skills").options];
            for (const skill of skills) {
                skill.data = skill.ability;
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            options = character.getSelectionOptions(skills, selectedValues, selectedElsewhere, "Half-elf skill proficiencies (choose 2) ...");
            for (const option of options) {
                option.noteText = option.data;
            }
        }
        if (selectionName == `${HalfElf.name}-language`) {
            const languages = [...sources.find(s => s.name == "languages").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                languages, selectedValues, selectedElsewhere, "Half-elf language (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${HalfElf.name}-ability-score-modifier-charisma`,
            title: `${HalfElf.title} ability score modifier`,
            value: 2,
            target: "ability-score:charisma"
        });

        const abilities = character.selections.find(s => s.name == `${HalfElf.name}-ability-score-increase`)?.values ?? [];
        for (const ability of abilities) {
            if (ability.value) {
                modifiers.push({
                    name: `${HalfElf.name}-ability-score-modifier-${ability.value}`,
                    title: `${HalfElf.title} ability score modifier`,
                    value: 1,
                    target: `ability-score:${ability.value}`
                });
            }
        }

        const skillProficiencies = character.selections.find(s => s.name == `${HalfElf.name}-skills`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${HalfElf.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        modifiers.push({
            name: `${HalfElf.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        modifiers.push({
            name: `${HalfElf.name}-languages-elvish`,
            title: "Language",
            value: { value: "elvish", text: "Elvish" },
            target: "language"
        });

        let language = null;
        const languages = character.selections.find(s => s.name == `${HalfElf.name}-language`)?.values ?? [];
        if (languages.length > 0) {
            language = languages[0];
        }
        if (language?.value) {
            modifiers.push({
                name: `${HalfElf.name}-languages-${language.value}`,
                title: "Language",
                value: language,
                target: "language"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "race";
                modifier.sourcePropertyValue = HalfElf.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // Darkvision
        const darkVisionHtml = `
            <p>
                Thanks to your elf blood, you have superior vision in dark and dim conditions. You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can’t discern color in darkness, only shades of gray.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${HalfElf.name}-darkvision`, "Darkvision", darkVisionHtml));

        // Fey Ancestry
        const feyAncestryHtml = `
            <p>
                You have advantage on saving throws against being charmed, and magic can’t put you to sleep.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${HalfElf.name}-fey-ancestry`, "Fey Ancestry", feyAncestryHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "race";
            feature.sourcePropertyValue = HalfElf.name;
            feature.cardSource = HalfElf.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
