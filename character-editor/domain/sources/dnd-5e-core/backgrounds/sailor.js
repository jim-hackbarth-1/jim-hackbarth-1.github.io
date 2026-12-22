
export class Sailor {

    static get name() {
        return "sailor";
    }

    static get title() {
        return "Sailor";
    }

    static get htmlPath() {
        return "dnd-5e-core/backgrounds/sailor.html";
    }

    static get startingEquipment() {
        return `
            <ul>
                <li>A belaying pin (club)</li>
                <li>50 feet of silk rope</li>
                <li>A lucky charm such as a rabbit foot, or other random trinket</li>
                <li>A set of common clothes</li>
                <li>A pouch containing 10 gp</li>
            </ul>
        `;
    }

    static getTraits() {
        return [
            { name: "trait-1", title: "My friends know they can rely on me, no matter what." },
            { name: "trait-2", title: "I work hard so that I can play hard when the work is done." },
            { name: "trait-3", title: "I enjoy sailing into new ports and making new friends over a flagon of ale." },
            { name: "trait-4", title: "I stretch the truth for the sake of a good story." },
            { name: "trait-5", title: "To me, a tavern brawl is a nice way to get to know a new city." },
            { name: "trait-6", title: "I never pass up a friendly wager." },
            { name: "trait-7", title: "My language is as foul as an otyugh nest." },
            { name: "trait-8", title: "I like a job well done, especially if I can convince someone else to do it." },
        ]
    }

    static getIdeals() {
        return [
            { name: "ideal-1", title: "<b>Respect.</b> The thing that keeps a ship together is mutual respect between captain and crew. (Good)" },
            { name: "ideal-2", title: "<b>Fairness.</b> We all do the work, so we all share in the rewards. (Lawful)" },
            { name: "ideal-3", title: "<b>Freedom.</b> The sea is freedom - the freedom to go anywhere and do anything. (Chaotic)" },
            { name: "ideal-4", title: "<b>Mastery.</b> I'm a predator, and the other ships on the sea are my prey. (Evil)" },
            { name: "ideal-5", title: "<b>People.</b> I'm committed to my crewmates, not to ideals. (Neutral)" },
            { name: "ideal-6", title: "<b>Aspiration.</b> Someday I'll own my own ship and chart my own destiny. (Any)" }
        ]
    }

    static getBonds() {
        return [
            { name: "bond-1", title: "I'm loyal to my captain first, everything else second." },
            { name: "bond-2", title: "The ship is most important – crewmates and captains come and go." },
            { name: "bond-3", title: "I'll always remember my first ship." },
            { name: "bond-4", title: "In a harbor town, I have a paramour whose eyes nearly stole me from the sea." },
            { name: "bond-5", title: "I was cheated out of my fair share of the profits, and I want to get my due." },
            { name: "bond-6", title: "Ruthless pirates murdered my captain and crewmates, plundered our ship, and left me to die. Vengeance will be mine." }
        ]
    }

    static getFlaws() {
        return [
            { name: "flaw-1", title: "I follow orders, even if I think they're wrong." },
            { name: "flaw-2", title: "I'll say anything to avoid having to do extra work." },
            { name: "flaw-3", title: "Once someone questions my courage, I never back down no matter how dangerous the situation." },
            { name: "flaw-4", title: "Once I start drinking, it's hard for me to stop." },
            { name: "flaw-5", title: "I can't help but pocket loose coins and other trinkets I come across." },
            { name: "flaw-6", title: "My pride will probably lead to my destruction." }
        ]
    }

    static getSelections(character) {
        return [];
    }

    static getSelectionOptions(character, selectionName, sources) {
        return [];
    }

    static applyModifiers(character, targetFilters) {
        const modifiers = [];
        modifiers.push({
            name: `${Sailor.name}-skill-proficiency-athletics`,
            title: "Skill proficiency",
            value: "athletics",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Sailor.name}-skill-proficiency-perception`,
            title: "Skill proficiency",
            value: "perception",
            target: "skill-proficiency"
        });
        modifiers.push({
            name: `${Sailor.name}-tool-proficiency-navigators-tools`,
            title: "Tool proficiency",
            value: "navigators-tools",
            target: "tool-proficiency"
        });
        for (const modifier of modifiers) {
            if (targetFilters.includeTarget(modifier.target)) {
                modifier.sourcePropertyName = "background";
                modifier.sourcePropertyValue = Sailor.name;
                character.addModifier(modifier);
            }
        }
    }

    static applyFeatures(features, character) {
        // vehicles (water)
        // Ship's Passage
        const tempFeatures = [];

        // background
        const backgroundHtml = character.getBackgroundHtml();
        if (backgroundHtml) {
            tempFeatures.push(character.getFeatureCard(Sailor.name, Sailor.title, backgroundHtml, Sailor.title));
        }

        // proficiency with water vehicles
        const proficiencyHtml = `
            <p>
                You have proficiency with water vehicles.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(
            `${Sailor.name}-water-vehicle-proficiency`, "Water vehicles proficiency", proficiencyHtml));

        // Ship's Passage
        const shipsPassageHtml = `
            <p>
                When you need to, you can secure free passage on a sailing ship for yourself and your adventuring companions. You might sail on the ship you served on, or another ship you have good relations with (perhaps one captained by a former crewmate). Because you're calling in a favor, you can't be certain of a schedule or route that will meet your every need. Your DM will determine how long it takes to get where you need to go. In return for your free passage, you and your companions are expected to assist the crew during the voyage.
            </p>
        `;
        tempFeatures.push(character.getFeatureCard(`${Sailor.name}-ships-passage`, "Ship's Passage", shipsPassageHtml));

        for (const feature of tempFeatures) {
            feature.sourcePropertyName = "background";
            feature.sourcePropertyValue = Sailor.name;
            feature.cardSource = Sailor.title;
            features.push(feature);
        }
    }

    static applySpells(spells, character) {

    }
}
