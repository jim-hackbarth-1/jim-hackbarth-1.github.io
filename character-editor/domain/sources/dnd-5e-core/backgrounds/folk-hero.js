
export class FolkHero {

    static get name() {
        return "folk-hero";
    }

    static get title() {
        return "Folk Hero";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/folk-hero.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A set of artisan’s tools (one of your choice)</li>
                <li>A shovel</li>
                <li>An iron pot</li>
                <li>A set of common clothes</li>
                <li>A pouch containing 10 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "I judge people by their actions, not their words." },
            { name: "trait-2", title: "If someone is in trouble, I’m always ready to lend help." },
            { name: "trait-3", title: "When I set my mind to something, I follow through no matter what gets in my way." },
            { name: "trait-4", title: "I have a strong sense of fair play and always try to find the most equitable solution to arguments." },
            { name: "trait-5", title: "I’m confident in my own abilities and do what I can to instill confidence in others." },
            { name: "trait-6", title: "Thinking is for other people. I prefer action." },
            { name: "trait-7", title: "I misuse long words in an attempt to sound smarter." },
            { name: "trait-8", title: "I get bored easily. When am I going to get on with my destiny?" },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Respect.</b> People deserve to be treated with dignity and respect. (Good)" },
            { name: "ideal-2", title: "<b>Fairness.</b> No one should get preferential treatment before the law, and no one is above the law. (Lawful)" },
            { name: "ideal-3", title: "<b>Freedom.</b> Tyrants must not be allowed to oppress the people. (Chaotic)" },
            { name: "ideal-4", title: "<b>Might.</b> If I become strong, I can take what I want—what I deserve. (Evil)" },
            { name: "ideal-5", title: "<b>Sincerity.</b> There’s no good in pretending to be something I’m not. (Neutral)" },
            { name: "ideal-6", title: "<b>Destiny.</b> Nothing and no one can steer me away from my higher calling. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "I have a family, but I have no idea where they are. One day, I hope to see them again." },
            { name: "bond-2", title: "I worked the land, I love the land, and I will protect the land." },
            { name: "bond-3", title: "A proud noble once gave me a horrible beating, and I will take my revenge on any bully I encounter." },
            { name: "bond-4", title: "My tools are symbols of my past life, and I carry them so that I will never forget my roots." },
            { name: "bond-5", title: "I protect those who cannot protect themselves." },
            { name: "bond-6", title: "I wish my childhood sweetheart had come with me to pursue my destiny." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "The tyrant who rules my land will stop at nothing to see me killed." },
            { name: "flaw-2", title: "I’m convinced of the significance of my destiny, and blind to my shortcomings and the risk of failure." },
            { name: "flaw-3", title: "The people who knew me when I was young know my shameful secret, so I can never go home again." },
            { name: "flaw-4", title: "I have a weakness for the vices of the city, especially hard drink." },
            { name: "flaw-5", title: "Secretly, I believe that things would be better if I were a tyrant lording over the land." },
            { name: "flaw-6", title: "I have trouble trusting in my allies." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${FolkHero.name}-defining-event`, "Defining Event", 1));
        selections.push(character.getSelection(
            character.selections, `${FolkHero.name}-tool-proficiency`, "Tool proficiency", 1, [{ name: "tools" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${FolkHero.name}-defining-event`) {
            const definingEvents = [...FolkHero.#definingEvents];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(definingEvents, selectedValues, [], "Defining Event (choose 1) ...");
        }
        if (selectionName == `${FolkHero.name}-tool-proficiency`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => t.properties && t.properties.some(p => p.name == "artisans-tools"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(tools, selectedValues, [], "Tool proficiency (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];

        modifiers.push({
            name: `${FolkHero.name}-skill-proficiency-animal-handling`,
            title: "Skill proficiency",
            value: "animal-handling",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${FolkHero.name}-skill-proficiency-survival`,
            title: "Skill proficiency",
            value: "survival",
            target: "skill-proficiency"
        });

        let tool = null;
        const tools = character.selections.find(s => s.name == `${FolkHero.name}-tool-proficiency`)?.values ?? [];
        if (tools.length > 0) {
            tool = tools[0];
        }
        if (tool?.value) {
            modifiers.push({
                name: `${FolkHero.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = FolkHero.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        let definingEvent = null;
        const definingEvents = character.selections.find(s => s.name == `${FolkHero.name}-defining-event`)?.values ?? [];
        if (definingEvents.length > 0) {
            definingEvent = definingEvents[0];
        }
        const additionalDetails = [];
        if (definingEvent?.value) {
            additionalDetails.push({ title: "Defining Event", text: definingEvent.text });
        }
        const backgroundHtml = character.getBackgroundHtml(additionalDetails);
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(FolkHero.name, FolkHero.title, backgroundHtml, FolkHero.title));
        }

        // proficiency with land vehicles
        const proficiencyHtml = `
            <p>
                You have proficiency with land vehicles.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${FolkHero.name}-land-vehicle-proficiency`, "Land vehicles proficiency", proficiencyHtml));

        // Rustic Hospitality
        const rusticHospitalityHtml = `
            <p>
                Since you come from the ranks of the common folk, you fit in among them with ease. You can find a place to hide, rest, or recuperate among other commoners, unless you have shown yourself to be a danger to them. They will shield you from the law or anyone else searching for you, though they will not risk their lives for you.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${FolkHero.name}-rustic-hospitality`, "Rustic Hospitality", rusticHospitalityHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = FolkHero.name;
            feature.cardSource = FolkHero.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

    static #definingEvents = [
        { name: "defining-event-1", title: "<p style='font-family:Calibri,sans-serif;'>I stood up to a tyrant’s agents.</p>" },
        { name: "defining-event-2", title: "<p style='font-family:Calibri,sans-serif;'>I saved people during a natural disaster.</p>" },
        { name: "defining-event-3", title: "<p style='font-family:Calibri,sans-serif;'>I stood alone against a terrible monster.</p>" },
        { name: "defining-event-4", title: "<p style='font-family:Calibri,sans-serif;'>I stole from a corrupt merchant to help the poor.</p>" },
        { name: "defining-event-5", title: "<p style='font-family:Calibri,sans-serif;'>I led a militia to fight off an invading army.</p>" },
        { name: "defining-event-6", title: "<p style='font-family:Calibri,sans-serif;'>I broke into a tyrant’s castle and stole weapons to arm the people.</p>" },
        { name: "defining-event-7", title: "<p style='font-family:Calibri,sans-serif;'>I trained the peasantry to use farm implements as weapons against a tyrant’s soldiers.</p>" },
        { name: "defining-event-8", title: "<p style='font-family:Calibri,sans-serif;'>A lord rescinded an unpopular decree after I led a symbolic act of protest against it.</p>" },
        { name: "defining-event-9", title: "<p style='font-family:Calibri,sans-serif;'>A celestial, fey, or similar creature gave me a blessing or revealed my secret origin.</p>" },
        { name: "defining-event-10", title: "<p style='font-family:Calibri,sans-serif;'>Recruited into a lord’s army, I rose to leadership and was commended for my heroism.</p>" }
    ];
}
