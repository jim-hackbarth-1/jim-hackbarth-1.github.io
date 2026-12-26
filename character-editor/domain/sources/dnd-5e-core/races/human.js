
export class Human {

    static get name() {
        return "human";
    }

    static get title() {
        return "Human";
    }

    static get htmlPath() {
        return "dnd-5e-core/races/human.html";
    }

    static get speed() {
        return 30;
    }

    static get size() {
        return "medium";
    }

    static get hasFeat() {
        return true;
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${Human.name}-ethnicity`, "Ethnicity", 1, [{ name: "ethnicities" }]));
        selections.push(character.getSelection(
            character.selections, `${Human.name}-ability-score-increase`, "Human ability score increase", 2));
        selections.push(character.getSelection(
            character.selections, `${Human.name}-skill-proficiency`, "Skill Proficiency", 1, [{ name: "skills" }]));
        selections.push(character.getSelection(
            character.selections, `${Human.name}-language`, "Language", 1, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${Human.name}-ethnicity`) {
            let ethnicities = [...sources.find(s => s.name == "ethnicities").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(ethnicities, selectedValues, [], "Ethnicity (choose 1) ...", true);
        }
        if (selectionName == `${Human.name}-ability-score-increase`) {
            const abilities = [
                { name: "strength", title: "Strength" },
                { name: "intelligence", title: "Intelligence" },
                { name: "wisdom", title: "Wisdom" },
                { name: "dexterity", title: "Dexterity" },
                { name: "constitution", title: "Constitution" },
                { name: "charisma", title: "Charisma" }
            ];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(abilities, selectedValues, [], "Human ability score increase (choose 2) ...");
        }
        if (selectionName == `${Human.name}-skill-proficiency`) {
            let skills = [...sources.find(s => s.name == "skills").options];
            for (const skill of skills) {
                skill.data = skill.ability;
            }
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "skill-proficiency" && !selectedValues.some(sv => sv.value == m.value))
                .map(m => m.value);
            options = character.getSelectionOptions(skills, selectedValues, selectedElsewhere, "Human skill proficiency (choose 1) ...");
            for (const option of options) {
                option.noteText = option.data;
            }
        }
        if (selectionName == `${Human.name}-language`) {
            const languages = [...sources.find(s => s.name == "languages").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                languages, selectedValues, selectedElsewhere, "Human language (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];

        const abilities = character.selections.find(s => s.name == `${Human.name}-ability-score-increase`)?.values ?? [];
        for (const ability of abilities) {
            if (ability.value) {
                modifiers.push({
                    name: `${Human.name}-ability-score-modifier-${ability.value}`,
                    title: `${Human.title} ability score modifier`,
                    value: 1,
                    target: `ability-score:${ability.value}`
                });
            }
        }

        const skillProficiencies = character.selections.find(s => s.name == `${Human.name}-skill-proficiency`)?.values ?? [];
        for (const skillProficiency of skillProficiencies) {
            if (skillProficiency.value) {
                modifiers.push({
                    name: `${Human.name}-skill-proficiency-${skillProficiency.value}`,
                    title: "Skill proficiency",
                    value: skillProficiency.value,
                    target: "skill-proficiency"
                });
            }
        }

        modifiers.push({
            name: `${Human.name}-languages-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });
        const languages = character.selections.find(s => s.name == `${Human.name}-language`)?.values ?? [];
        for (const language of languages) {
            if (language.value) {
                modifiers.push({
                    name: `${Human.name}-languages-${language.value}`,
                    title: "Language",
                    value: language,
                    target: "language"
                });
            }
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "race";
                modifier.sourcePropertyValue = Human.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        
    }

    static applySpells(spells, character) {

    }

}
