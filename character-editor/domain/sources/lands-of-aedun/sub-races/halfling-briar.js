
export class HalflingBriar {

    static get name() {
        return "halfling-briar";
    }

    static get title() {
        return "Briar Halfling";
    }

    static get htmlPath() {
        return "lands-of-aedun/sub-races/halfling-briar.html";
    }

    static get race() {
        return "halfling";
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${HalflingBriar.name}-language`, "Language", 1, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${HalflingBriar.name}-language`) {
            let languages = [...sources.find(s => s.name == "languages").options];
            const briarHalflingLanguages = ["sylvan", "sea-bash"];
            languages = languages.filter(l => briarHalflingLanguages.includes(l.name));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(
                languages, selectedValues, selectedElsewhere, "Language (choose 1) ...", true);
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${HalflingBriar.name}-ability-score-modifier-intelligence`,
            title: `${HalflingBriar.title} ability score modifier`,
            value: 1,
            target: "ability-score:intelligence"
        });
        modifiers.push({
            name: `${HalflingBriar.name}-skill-bonus-nature`,
            title: "Skill modifier",
            value: 5,
            target: "skill:nature"
        });
        modifiers.push({
            name: `${HalflingBriar.name}-skill-bonus-investigation`,
            title: "Skill modifier",
            value: 5,
            target: "skill:investigation"
        });
        modifiers.push({
            name: `${HalflingBriar.name}-initiative-bonus`,
            title: "Initiative modifier",
            value: 5,
            target: "initiative"
        });
        modifiers.push({
            name: `${HalflingBriar.name}-language-common`,
            title: "Language",
            value: { value: "common", text: "Common" },
            target: "language"
        });

        let language = null;
        const languages = character.selections.find(s => s.name == `${HalflingBriar.name}-language`)?.values ?? [];
        if (languages.length > 0) {
            language = languages[0];
        }
        if (language?.value) {
            modifiers.push({
                name: `${HalflingBriar.name}-language-${language.value}`,
                title: "Language",
                value: language,
                target: "language"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "sub-race";
                modifier.sourcePropertyValue = HalflingBriar.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {

    }

    static applySpells(spells, character) {

    }

}
