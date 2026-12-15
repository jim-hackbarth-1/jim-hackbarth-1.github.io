
export class GuildArtisan {

    static get name() {
        return "guild-artisan";
    }

    static get title() {
        return "Guild Artisan";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/guild-artisan.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A set of artisan’s tools (one of your choice)</li>
                <li>A letter of introduction from your guild</li>
                <li>A set of traveler's clothes</li>
                <li>A pouch containing 15 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "I believe that anything worth doing is worth doing right. I can't help it – I'm a perfectionist." },
            { name: "trait-2", title: "I'm a snob who looks down on those who can't appreciate fine art." },
            { name: "trait-3", title: "I always want to know how things work and what makes people tick." },
            { name: "trait-4", title: "I'm full of witty aphorisms and have a proverb for every occasion." },
            { name: "trait-5", title: "I'm rude to people who lack my commitment to hard work and fair play." },
            { name: "trait-6", title: "I like to talk at length about my profession." },
            { name: "trait-7", title: "I don't part with my money easily and will haggle tirelessly to get the best deal possible." },
            { name: "trait-8", title: "I'm well known for my work, and I want to make sure everyone appreciates it. I'm always taken aback when people haven't heard of me." },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Community.</b> It is the duty of all civilized people to strengthen the bonds of community and the security of civilization. (Lawful)" },
            { name: "ideal-2", title: "<b>Generosity.</b> My talents were given to me so that I could use them to benefit the world. (Good)" },
            { name: "ideal-3", title: "<b>Freedom.</b> Everyone should be free to pursue his or her own livelihood. (Chaotic)" },
            { name: "ideal-4", title: "<b>Greed.</b> I'm only in it for the money. (Evil)" },
            { name: "ideal-5", title: "<b>People.</b> I'm committed to the people I care about, not to ideals. (Neutral)" },
            { name: "ideal-6", title: "<b>Aspiration.</b> I work hard to be the best there is at my craft. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "The workshop where I learned my trade is the most important place in the world to me." },
            { name: "bond-2", title: "I created a great work for someone, and then found them unworthy to receive it. I'm still looking for someone worthy." },
            { name: "bond-3", title: "I owe my guild a great debt for forging me into the person I am today." },
            { name: "bond-4", title: "I pursue wealth to secure someone's love." },
            { name: "bond-5", title: "One day I will return to my guild and prove that I am the greatest artisan of them all." },
            { name: "bond-6", title: "I will get revenge on the evil forces that destroyed my place of business and ruined my livelihood." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "I'll do anything to get my hands on something rare or priceless." },
            { name: "flaw-2", title: "I'm quick to assume that someone is trying to cheat me." },
            { name: "flaw-3", title: "No one must ever learn that I once stole money from guild coffers." },
            { name: "flaw-4", title: "I'm never satisfied with what I have – I always want more." },
            { name: "flaw-5", title: "I would kill to acquire a noble title." },
            { name: "flaw-6", title: "I'm horribly jealous of anyone who can outshine my handiwork. Everywhere I go, I'm surrounded by rivals." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(
            character.selections, `${GuildArtisan.name}-guild-business`, "Guild Business", 1));
        selections.push(character.getSelection(
            character.selections, `${GuildArtisan.name}-tool-proficiency`, "Tool proficiency", 1, [{ name: "tools" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${GuildArtisan.name}-guild-business`) {
            const guildBusinesses = [...GuildArtisan.#guildBusinesses];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(guildBusinesses, selectedValues, [], "Guild Business (choose 1) ...");
        }
        if (selectionName == `${GuildArtisan.name}-tool-proficiency`) {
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
            name: `${GuildArtisan.name}-skill-proficiency-insight`,
            title: "Skill proficiency",
            value: "insight",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${GuildArtisan.name}-skill-proficiency-persuasion`,
            title: "Skill proficiency",
            value: "persuasion",
            target: "skill-proficiency"
        });

        let tool = null;
        const tools = character.selections.find(s => s.name == `${GuildArtisan.name}-tool-proficiency`)?.values ?? [];
        if (tools.length > 0) {
            tool = tools[0];
        }
        if (tool?.value) {
            modifiers.push({
                name: `${GuildArtisan.name}-tool-proficiency-${tool.value}`,
                title: "Tool proficiency",
                value: tool.value,
                target: "tool-proficiency"
            });
        }
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = GuildArtisan.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        let guildBusiness = null;
        const guildBusinesses = character.selections.find(s => s.name == `${GuildArtisan.name}-guild-business`)?.values ?? [];
        if (guildBusinesses.length > 0) {
            guildBusiness = guildBusinesses[0];
        }
        const additionalDetails = [];
        if (guildBusiness?.value) {
            additionalDetails.push({ title: "Guild Business", text: guildBusiness.text });
        }
        const backgroundHtml = character.getBackgroundHtml(additionalDetails);
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(GuildArtisan.name, GuildArtisan.title, backgroundHtml, GuildArtisan.title));
        }

        // Guild Membership
        const guildMembershipHtml = `
            <p>
                As an established and respected member of a guild, you can rely on certain benefits that membership provides. Your fellow guild members will provide you with lodging and food if necessary, and pay for your funeral if needed. In some cities and towns, a guildhall offers a central place to meet other members of your profession, which can be a good place to meet potential patrons, allies, or hirelings.
            </p>
            <p>
                Guilds often wield tremendous political power. If you are accused of a crime, your guild will support you if a good case can be made for your innocence or the crime is justifiable. You can also gain access to powerful political figures through the guild, if you are a member in good standing. Such connections might require the donation of money or magic items to the guild's coffers.
            </p>
            <p>
                You must pay dues of 5 gp per month to the guild. If you miss payments, you must make up back dues to remain in the guild's good graces.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${GuildArtisan.name}-guild-membership`, "Guild Membership", guildMembershipHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = GuildArtisan.name;
            feature.cardSource = GuildArtisan.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

    static #guildBusinesses = [
        { name: "business-1", title: "Alchemists and apothecaries" },
        { name: "business-2", title: "Armorers, locksmiths, and finesmiths" },
        { name: "business-3", title: "Brewers, distillers, and vintners" },
        { name: "business-4", title: "Calligraphers, scribes, and scriveners" },
        { name: "business-5", title: "Carpenters, roofers, and plasterers" },
        { name: "business-6", title: "Cartographers, surveyors, and chart-makers" },
        { name: "business-7", title: "Cobblers and shoemakers" },
        { name: "business-8", title: "Cooks and bakers" },
        { name: "business-8", title: "Glassblowers and glaziers" },
        { name: "business-10", title: "Jewelers and gemcutters" },
        { name: "business-11", title: "Leatherworkers, skinners, and tanners" },
        { name: "business-12", title: "Masons and stonecutters" },
        { name: "business-13", title: "Painters, limners, and sign - makers" },
        { name: "business-14", title: "Potters and tile - makers" },
        { name: "business-15", title: "Shipwrights and sailmakers" },
        { name: "business-16", title: "Smiths and metal - forgers" },
        { name: "business-17", title: "Tinkers, pewterers, and casters" },
        { name: "business-18", title: "Wagon - makers and wheelwrights" },
        { name: "business-19", title: "Weavers and dyers" },
        { name: "business-20", title: "Woodcarvers, coopers, and bowyers" }
    ];
}
