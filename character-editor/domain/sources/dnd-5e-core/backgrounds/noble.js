
export class Noble {

    static get name() {
        return "noble";
    }

    static get title() {
        return "Noble";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/noble.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A set of fine clothes</li>
                <li>A signet ring</li>
                <li>A scroll of pedigree</li>
                <li>A purse containing 25 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "My eloquent flattery makes everyone I talk to feel like the most wonderful and important person in the world." },
            { name: "trait-2", title: "The common folk love me for my kindness and generosity." },
            { name: "trait-3", title: "No one could doubt by looking at my regal bearing that I am a cut above the unwashed masses." },
            { name: "trait-4", title: "I take great pains to always look my best and follow the latest fashions." },
            { name: "trait-5", title: "I don't like to get my hands dirty, and I won't be caught dead in unsuitable accommodations." },
            { name: "trait-6", title: "Despite my noble birth, I do not place myself above other folk.We all have the same blood." },
            { name: "trait-7", title: "My favor, once lost, is lost forever." },
            { name: "trait-8", title: "If you do me an injury, I will crush you, ruin your name, and salt your fields." }
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Respect.</b> Respect is due to me because of my position, but all people regardless of station deserve to be treated with dignity. (Good)" },
            { name: "ideal-2", title: "<b>Responsibility.</b> It is my duty to respect the authority of those above me, just as those below me must respect mine. (Lawful)" },
            { name: "ideal-3", title: "<b>Independence.</b> I must prove that I can handle myself without the coddling of my family. (Chaotic)" },
            { name: "ideal-4", title: "<b>Power.</b> If I can attain more power, no one will tell me what to do. (Evil)" },
            { name: "ideal-5", title: "<b>Family.</b> Blood runs thicker than water. (Any)" },
            { name: "ideal-6", title: "<b>Noble Obligation.</b> It is my duty to protect and care for the people beneath me. (Good)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "I will face any challenge to win the approval of my family." },
            { name: "bond-2", title: "My house's alliance with another noble family must be sustained at all costs." },
            { name: "bond-3", title: "Nothing is more important than the other members of my family." },
            { name: "bond-4", title: "I am in love with the heir of a family that my family despises." },
            { name: "bond-5", title: "My loyalty to my sovereign is unwavering." },
            { name: "bond-6", title: "The common folk must see me as a hero of the people." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "I secretly believe that everyone is beneath me." },
            { name: "flaw-2", title: "I hide a truly scandalous secret that could ruin my family forever." },
            { name: "flaw-3", title: "I too often hear veiled insults and threats in every word addressed to me, and I'm quick to anger." },
            { name: "flaw-4", title: "I have an insatiable desire for carnal pleasures." },
            { name: "flaw-5", title: "In fact, the world does revolve around me." },
            { name: "flaw-6", title: "By my words and actions, I often bring shame to my family." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${Noble.name}-tool-proficiency`, "Tool proficiency", 1, [{ name: "tools" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${Noble.name}-tool-proficiency`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => t.properties && t.properties.some(p => p.name == "gaming-set"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(tools, selectedValues, [], "Tool proficiency (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];

        modifiers.push({
            name: `${Noble.name}-skill-proficiency-history`,
            title: "Skill proficiency",
            value: "history",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Noble.name}-skill-proficiency-persuasion`,
            title: "Skill proficiency",
            value: "persuasion",
            target: "skill-proficiency"
        });

        let tool = null;
        const tools = character.selections.find(s => s.name == `${Noble.name}-tool-proficiency`)?.values ?? [];
        if (tools.length > 0) {
            tool = tools[0];
        }
        if (tool?.value) {
            modifiers.push({
                name: `${Noble.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = Noble.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        const backgroundHtml = character.getBackgroundHtml();
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(Noble.name, Noble.title, backgroundHtml, Noble.title));
        }

        // Position of Privilege
        const positionOfPrivilegeHtml = `
            <p>
                Thanks to your noble birth, people are inclined to think the best of you. You are welcome in high society, and people assume you have the right to be wherever you are. The common folk make every effort to accommodate you and avoid your displeasure, and other people of high birth treat you as a member of the same social sphere. You can secure an audience with a local noble if you need to.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${Noble.name}-position-of-privilege`, "Position of Privilege", positionOfPrivilegeHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = Noble.name;
            feature.cardSource = Noble.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

}
