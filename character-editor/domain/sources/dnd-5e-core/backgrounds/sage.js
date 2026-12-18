
export class Sage {

    static get name() {
        return "sage";
    }

    static get title() {
        return "Sage";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/sage.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A bottle of ink</li>
                <li>A quill</li>
                <li>A small knife</li>
                <li>A letter from a dead colleague posing a question you have not yet been able to answer</li>
                <li>A set of common clothes</li>
                <li>A pouch containing 10 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "I use polysyllabic words that convey the impression of great erudition." },
            { name: "trait-2", title: "I've read every book in the world's greatest libraries – or I like to boast that I have." },
            { name: "trait-3", title: "I'm used to helping out those who aren't as smart as I am, and I patiently explain anything and everything to others." },
            { name: "trait-4", title: "There's nothing I like more than a good mystery." },
            { name: "trait-5", title: "I'm willing to listen to every side of an argument before I make my own judgment." },
            { name: "trait-6", title: "I… speak… slowly… when talking… to idiots,… which… almost… everyone… is… compared… to me." },
            { name: "trait-7", title: "I am horribly, horribly awkward in social situations." },
            { name: "trait-8", title: "I'm convinced that people are always trying to steal my secrets." },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Knowledge.</b> The path to power and self-improvement is through knowledge. (Neutral)" },
            { name: "ideal-2", title: "<b>Beauty.</b> What is beautiful points us beyond itself toward what is true. (Good)" },
            { name: "ideal-3", title: "<b>Logic.</b> Emotions must not cloud our logical thinking. (Lawful)" },
            { name: "ideal-4", title: "<b>No Limits.</b> Nothing should fetter the infinite possibility inherent in all existence. (Chaotic)" },
            { name: "ideal-5", title: "<b>Power.</b> Knowledge is the path to power and domination. (Evil)" },
            { name: "ideal-6", title: "<b>Self - Improvement.</b> The goal of a life of study is the betterment of oneself. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "It is my duty to protect my students." },
            { name: "bond-2", title: "I have an ancient text that holds terrible secrets that must not fall into the wrong hands." },
            { name: "bond-3", title: "I work to preserve a library, university, scriptorium, or monastery." },
            { name: "bond-4", title: "My life's work is a series of tomes related to a specific field of lore." },
            { name: "bond-5", title: "I've been searching my whole life for the answer to a certain question." },
            { name: "bond-6", title: "I sold my soul for knowledge. I hope to do great deeds and win it back." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "I am easily distracted by the promise of information." },
            { name: "flaw-2", title: "Most people scream and run when they see a demon. I stop and take notes on its anatomy." },
            { name: "flaw-3", title: "Unlocking an ancient mystery is worth the price of a civilization." },
            { name: "flaw-4", title: "I overlook obvious solutions in favor of complicated ones." },
            { name: "flaw-5", title: "I speak without really thinking through my words, invariably insulting others." },
            { name: "flaw-6", title: "I can't keep a secret to save my life, or anyone else's." }
        ]
    }

    static getSelections(character) {
        const selections = [];
        selections.push(character.getSelection(character.selections, `${Sage.name}-specialty`, "Specialty", 1));
        selections.push(character.getSelection(character.selections, `${Sage.name}-languages`, "Languages", 2, [{ name: "languages" }]));
        return selections;
    }

    static getSelectionOptions(character, selectionName, sources) {
        let options = [];
        if (selectionName == `${Sage.name}-specialty`) {
            const specialties = [...Sage.#specialties];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            options = character.getSelectionOptions(specialties, selectedValues, [], "Specialty (choose 1) ...");
        }
        if (selectionName == `${Sage.name}-languages`) {
            const languages = [...sources.find(s => s.name == "languages").options];
            const selectedValues = character.selections.find(s => s.name == selectionName)?.values ?? [];
            const selectedElsewhere = character.modifiers
                .filter(m => m.target == "language" && !selectedValues.some(sv => sv.value == m.value?.value))
                .map(m => m.value);
            options = character.getSelectionOptions(languages, selectedValues, selectedElsewhere, "Languages (choose 2) ...", true);
        }
        return options;
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];

        modifiers.push({
            name: `${Sage.name}-skill-proficiency-arcana`,
            title: "Skill proficiency",
            value: "arcana",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Sage.name}-skill-proficiency-history`,
            title: "Skill proficiency",
            value: "history",
            target: "skill-proficiency"
        });

        const languages = character.selections.find(s => s.name == `${Sage.name}-languages`)?.values ?? [];
        for (const language of languages) {
            if (language.value) {
                modifiers.push({
                    name: `${Sage.name}-language-${language.value}`,
                    title: "Language",
                    value: language,
                    target: "language"
                });
            }
        }

        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = Sage.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        const tempFeatures = [];

        // background
        let specialty = null;
        const specialties = character.selections.find(s => s.name == `${Sage.name}-specialty`)?.values ?? [];
        if (specialties.length > 0) {
            specialty = specialties[0];
        }
        const additionalDetails = [];
        if (specialty?.value) {
            additionalDetails.push({ title: "Specialty", text: specialty.text });
        }
        const backgroundHtml = character.getBackgroundHtml(additionalDetails);
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(Sage.name, Sage.title, backgroundHtml, Sage.title));
        }

        // Researcher
        const researcherHtml = `
            <p>
                When you attempt to learn or recall a piece of lore, if you do not know that information, you often know where and from whom you can obtain it. Usually, this information comes from a library, scriptorium, university, or a sage or other learned person or creature. Your DM might rule that the knowledge you seek is secreted away in an almost inaccessible place, or that it simply cannot be found. Unearthing the deepest secrets of the multiverse can require an adventure or even a whole campaign.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Sage.name}-researcher`, "Researcher", researcherHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = Sage.name;
            feature.cardSource = Sage.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }

    static #specialties = [
        { name: "specialty-1", title: "Alchemist" },
        { name: "specialty-2", title: "Astronomer" },
        { name: "specialty-3", title: "Discredited academic" },
        { name: "specialty-4", title: "Librarian" },
        { name: "specialty-5", title: "Professor" },
        { name: "specialty-6", title: "Researcher" },
        { name: "specialty-7", title: "Wizard's apprentice" },
        { name: "specialty-8", title: "Scribe" }
    ];

}
