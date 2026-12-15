
export class Outlander {

    static get name() {
        return "outlander";
    }

    static get title() {
        return "Outlander";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/outlander.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A staff</li>
                <li>A hunting trap</li>
                <li>A trophy from an animal you killed</li>
                <li>A set of traveler's clothes</li>
                <li>A pouch containing 10 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "I'm driven by a wanderlust that led me away from home." },
            { name: "trait-2", title: "I watch over my friends as if they were a litter of newborn pups." },
            { name: "trait-3", title: "I once ran twenty - five miles without stopping to warn my clan of an approaching orc horde. I'd do it again if I had to." },
            { name: "trait-4", title: "I have a lesson for every situation, drawn from observing nature." },
            { name: "trait-5", title: "I place no stock in wealthy or well - mannered folk. Money and manners won't save you from a hungry owlbear." },
            { name: "trait-6", title: "I'm always picking things up, absently fiddling with them, and sometimes accidentally breaking them." },
            { name: "trait-7", title: "I feel far more comfortable around animals than people." },
            { name: "trait-8", title: "I was, in fact, raised by wolves." },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Change.</b> Life is like the seasons, in constant change, and we must change with it. (Chaotic)" },
            { name: "ideal-2", title: "<b>Greater Good.</b> It is each person's responsibility to make the most happiness for the whole tribe. (Good)" },
            { name: "ideal-3", title: "<b>Honor.</b> If I dishonor myself, I dishonor my whole clan. (Lawful)" },
            { name: "ideal-4", title: "<b>Might.</b> The strongest are meant to rule. (Evil)" },
            { name: "ideal-5", title: "<b>Nature.</b> The natural world is more important than all the constructs of civilization. (Neutral)" },
            { name: "ideal-6", title: "<b>Glory.</b> I must earn glory in battle, for myself and my clan. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "My family, clan, or tribe is the most important thing in my life, even when they are far from me."},
            { name: "bond-2", title: "An injury to the unspoiled wilderness of my home is an injury to me." },
            { name: "bond-3", title: "I will bring terrible wrath down on the evildoers who destroyed my homeland." },
            { name: "bond-4", title: "I am the last of my tribe, and it is up to me to ensure their names enter legend." },
            { name: "bond-5", title: "I suffer awful visions of a coming disaster and will do anything to prevent it." },
            { name: "bond-6", title: "It is my duty to provide children to sustain my tribe." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "I am too enamored of ale, wine, and other intoxicants." },
            { name: "flaw-2", title: "There's no room for caution in a life lived to the fullest." },
            { name: "flaw-3", title: "I remember every insult I've received and nurse a silent resentment toward anyone who's ever wronged me." },
            { name: "flaw-4", title: "I am slow to trust members of other races, tribes, and societies." },
            { name: "flaw-5", title: "Violence is my answer to almost any challenge." },
            { name: "flaw-6", title: "Don't expect me to save those who can't save themselves. It is nature's way that the strong thrive and the weak perish." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${Outlander.name}-origin`, "Origin", 1));
        selections.push(character.getSelection(
            character.selections, `${Outlander.name}-musical-instrument`, "Musical Instrument", 1, [{ name: "tools" }]));
        selections.push(character.getSelection(
            character.selections, `${Outlander.name}-language`, "Language", 1, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${Outlander.name}-origin`) {
            const origins = [...Outlander.#origins];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(origins, selectedValues, [], "Origin (choose 1) ...");
        }
        if (selectionName == `${Outlander.name}-musical-instrument`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => t.properties && t.properties.some(p => p.name == "musical-instrument"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(tools, selectedValues, [], "Musical Instrument (choose 1) ...");
        }
        if (selectionName == `${Outlander.name}-language`) {
            const languages = [...sources.find(s => s.name == "languages").options];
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
            name: `${Outlander.name}-skill-proficiency-athletics`,
            title: "Skill proficiency",
            value: "athletics",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Outlander.name}-skill-proficiency-survival`,
            title: "Skill proficiency",
            value: "survival",
            target: "skill-proficiency"
        });

        let tool = null;
        const tools = character.selections.find(s => s.name == `${Outlander.name}-musical-instrument`)?.values ?? [];
        if (tools.length > 0) {
            tool = tools[0];
        }
        if (tool?.value) {
            modifiers.push({
                name: `${Outlander.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }

        let language = null;
        const languages = character.selections.find(s => s.name == `${Outlander.name}-language`)?.values ?? [];
        if (languages.length > 0) {
            language = languages[0];
        }
        if (language?.value) {
            modifiers.push({
                name: `${Outlander.name}-language-${language.value}`,
                title: "Language",
                value: language,
                target: "language"
            });
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = Outlander.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        let origin = null;
        const origins = character.selections.find(s => s.name == `${Outlander.name}-origin`)?.values ?? [];
        if (origins.length > 0) {
            origin = origins[0];
        }
        const additionalDetails = [];
        if (origin?.value) {
            additionalDetails.push({ title: "Origin", text: origin.text });
        }
        const backgroundHtml = character.getBackgroundHtml(additionalDetails);
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(Outlander.name, Outlander.title, backgroundHtml, Outlander.title));
        }

        // Wanderer
        const wandererHtml = `
            <p>
                You have an excellent memory for maps and geography, and you can always recall the general layout of terrain, settlements, and other features around you. In addition, you can find food and fresh water for yourself and up to five other people each day, provided that the land offers berries, small game, water, and so forth.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Outlander.name}-wanderer`, "Wanderer", wandererHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = Outlander.name;
            feature.cardSource = Outlander.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

    static #origins = [
        { name: "origin-1", title: "Forester" },
        { name: "origin-2", title: "Trapper" },
        { name: "origin-3", title: "Homesteader" },
        { name: "origin-4", title: "Guide" },
        { name: "origin-5", title: "Exile or outcast" },
        { name: "origin-6", title: "Bounty hunter" },
        { name: "origin-7", title: "Pilgrim" },
        { name: "origin-8", title: "Tribal nomad" },
        { name: "origin-9", title: "Hunter-gatherer" },
        { name: "origin-10", title: "Tribal marauder" },
    ];
}
