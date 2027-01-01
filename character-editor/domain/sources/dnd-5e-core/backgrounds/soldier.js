
export class Soldier {

    static get name() {
        return "soldier";
    }

    static get title() {
        return "Soldier";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/soldier.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>An insignia of rank</li>
                <li>A trophy taken from a fallen enemy (a dagger, broken blade, or piece of a banner)</li>
                <li>A set of bone dice or a deck of cards</li>
                <li>A set of common clothes</li>
                <li>A pouch containing 10 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "I'm always polite and respectful." },
            { name: "trait-2", title: "I'm haunted by memories of war. I can't get the images of violence out of my mind." },
            { name: "trait-3", title: "I've lost too many friends, and I'm slow to make new ones." },
            { name: "trait-4", title: "I'm full of inspiring and cautionary tales from my military experience relevant to almost every combat situation." },
            { name: "trait-5", title: "I can stare down a hell hound without flinching." },
            { name: "trait-6", title: "I enjoy being strong and like breaking things." },
            { name: "trait-7", title: "I have a crude sense of humor." },
            { name: "trait-8", title: "I face problems head - on. A simple, direct solution is the best path to success." },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Greater Good.</b> Our lot is to lay down our lives in defense of others. (Good)" },
            { name: "ideal-2", title: "<b>Responsibility.</b> I do what I must and obey just authority. (Lawful)" },
            { name: "ideal-3", title: "<b>Independence.</b> When people follow orders blindly, they embrace a kind of tyranny. (Chaotic)" },
            { name: "ideal-4", title: "<b>Might.</b> In life as in war, the stronger force wins. (Evil)" },
            { name: "ideal-5", title: "<b>Live and Let Live.</b> Ideals aren't worth killing over or going to war for. (Neutral)" },
            { name: "ideal-6", title: "<b>Nation.</b> My city, nation, or people are all that matter. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "I would still lay down my life for the people I served with." },
            { name: "bond-2", title: "Someone saved my life on the battlefield. To this day, I will never leave a friend behind." },
            { name: "bond-3", title: "My honor is my life." },
            { name: "bond-4", title: "I'll never forget the crushing defeat my company suffered or the enemies who dealt it." },
            { name: "bond-5", title: "Those who fight beside me are those worth dying for." },
            { name: "bond-6", title: "I fight for those who cannot fight for themselves." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "The monstrous enemy we faced in battle still leaves me quivering with fear." },
            { name: "flaw-2", title: "I have little respect for anyone who is not a proven warrior." },
            { name: "flaw-3", title: "I made a terrible mistake in battle that cost many lives – and I would do anything to keep that mistake secret." },
            { name: "flaw-4", title: "My hatred of my enemies is blind and unreasoning." },
            { name: "flaw-5", title: "I obey the law, even if the law causes misery." },
            { name: "flaw-6", title: "I'd rather eat my armor than admit when I'm wrong." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(character.selections, `${Soldier.name}-specialty`, "Specialty", 1));
        selections.push(character.getSelection(
            character.selections, `${Soldier.name}-gaming-set`, "Gaming set", 1, [{ name: "tools" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${Soldier.name}-specialty`) {
            const specialties = [...Soldier.#specialties];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(specialties, selectedValues, [], "Specialty (choose 1) ...");
        }
        if (selectionName == `${Soldier.name}-gaming-set`) {
            let tools = [...sources.find(s => s.name == "tools").options];
            tools = tools.filter(t => t.properties && t.properties.some(p => p.name == "gaming-set"));
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(tools, selectedValues, [], "Gaming set (choose 1) ...");
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];

        modifiers.push({
            name: `${Soldier.name}-skill-proficiency-athletics`,
            title: "Skill proficiency",
            value: "athletics",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Soldier.name}-skill-proficiency-intimidation`,
            title: "Skill proficiency",
            value: "intimidation",
            target: "skill-proficiency"
        });

        let tool = null;
        const tools = character.selections.find(s => s.name == `${Soldier.name}-gaming-set`)?.values ?? [];
        if (tools.length > 0) {
            tool = tools[0];
        }
        if (tool?.value) {
            modifiers.push({
                name: `${Soldier.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = Soldier.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        let specialty = null;
        const specialties = character.selections.find(s => s.name == `${Soldier.name}-specialty`)?.values ?? [];
        if (specialties.length > 0) {
            specialty = specialties[0];
        }
        const additionalDetails = [];
        if (specialty?.value) {
            additionalDetails.push({ title: "Specialty", text: specialty.text });
        }
        const backgroundHtml = character.getBackgroundHtml(additionalDetails);
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(Soldier.name, Soldier.title, backgroundHtml, Soldier.title));
        }

        // proficiency with land vehicles
        const proficiencyHtml = `
            <p>
                You have proficiency with land vehicles.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${Soldier.name}-land-vehicle-proficiency`, "Land vehicles proficiency", proficiencyHtml));

        // Military Rank
        const militaryRankHtml = `
            <p>
                You have a military rank from your career as a soldier. Soldiers loyal to your former military organization still recognize your authority and influence, and they defer to you if they are of a lower rank. You can invoke your rank to exert influence over other soldiers and requisition simple equipment or horses for temporary use. You can also usually gain access to friendly military encampments and fortresses where your rank is recognized.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Soldier.name}-military-rank`, "Military Rank", militaryRankHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = Soldier.name;
            feature.cardSource = Soldier.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

    static #specialties = [
        { name: "specialty-1", title: "Officer" },
        { name: "specialty-2", title: "Scout" },
        { name: "specialty-3", title: "Infantry" },
        { name: "specialty-4", title: "Cavalry" },
        { name: "specialty-5", title: "Healer" },
        { name: "specialty-6", title: "Quartermaster" },
        { name: "specialty-7", title: "Standard bearer" },
        { name: "specialty-8", title: "Support staff (cook, blacksmith, or the like)" }
    ];

}
